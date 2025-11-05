import ValidaCpf from "./ValidaCpf";

export default class GeraCpf{
    rand(min = 100000000, max = 999999999){
        return String(Math.floor(Math.random() * (max - min) + min));
    }

    formatador(cpf){
        return(
            cpf.slice(0,3) + '.' +
            cpf.slice(3,6) + '.' +
            cpf.slice(6,9) + '-' +
            cpf.slice(9,11) 
        );   
    }

    gerador(){
        const cpfIcomplete = this.rand();
        const digito1 = ValidaCpf.criaDigito(cpfIcomplete);
        console.log(digito1);
        const digito2 = ValidaCpf.criaDigito(cpfIcomplete + digito1);
        const cpfComplete = cpfIcomplete + digito1 + digito2;
        return this.formatador(cpfComplete);
    }
}

// const n = new GeraCpf();
// console.log(n.rand());