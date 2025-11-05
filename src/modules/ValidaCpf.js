/*
705.484.450-52 

7   0  5   4   8   4   4   5   0   5   2
10  9  8   7   6   5   4   3   2   
70  0  40  28  48  20  16  15  0 += 237

11 - (237 % 11) = 5 (primeiro dígito)

7   0  5   4   8   4   4   5   0   5   2
11  10 9   8   7   6   5   4   3   2
77  0  45  32  56  24  20  20  0  10 += 284

11 - (284 % 11) = 2 (segundo dígito)
*/

export default class ValidaCpf {
    constructor(cpfLimpo){
        this.cpfLimpo = cpfLimpo.replace(/\D+/g, '');
    }
    static criaDigito(cpfParcial){
        const cpfArray = Array.from(cpfParcial);
        let count = cpfArray.length + 1;
        
        const total = cpfArray.reduce(function (ac, val){
            ac += Number(val) * count;
            console.log(ac, val, count);
            count --;
            return ac;
        }, 0)

        const digito = 11 - (total % 11);
        return digito > 9 ? '0' : String(digito);;
    }

    validar(cpfParcial){
        if(typeof this.cpfLimpo === 'undefined') return false;
        if(this.cpfLimpo.length !== 11) return false;

        cpfParcial = this.cpfLimpo.slice(0, 9);
        const digito1 = this.criaDigito(cpfParcial);
        const digito2 = this.criaDigito(cpfParcial + digito1);

        const novoCpf = cpfParcial + digito1 + digito2;
        //console.log(novoCpf);
        return novoCpf;
    }
}

// const cpf = new ValidaCpf('705.484.450-52');

// console.log(cpf.validar());