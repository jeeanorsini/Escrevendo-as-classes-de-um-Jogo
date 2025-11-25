class hero {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }
    atacar() {
        if (this.tipo === 'mago') {
            console.log(`${this.nome} atacou usando magia`);
        } else if (this.tipo === 'guerreiro') {
            console.log(`${this.nome} atacou usando espada`);
        } else if (this.tipo === 'monge') {
            console.log(`${this.nome} atacou usando artes marciais`);
        } else if (this.tipo === 'ninja') {
            console.log(`${this.nome} atacou usando shuriken`);
        }
    }
}

let SungJinWoo = new hero('Sung Jin-Woo', 30, 'mago');
let ChaHaeIn = new hero('Cha Hae-In', 25, 'guerreiro');

SungJinWoo.atacar();
ChaHaeIn.atacar();