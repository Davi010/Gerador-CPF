// import * as Module from './modulo.js';

// const p1 = new Module.Pessoa(Module.nome, Module.sobrenome);
// console.log(p1);

import GeraCpf from "./modules/GeraCpf";

(function(){
    const gerad = new GeraCpf();
    const cpfgerado = document.querySelector('.resultado');
    cpfgerado.innerHTML = gerad.gerador();
})();
