function pessoa (nome, idade, estado) {
    this.nome = nome;
    this.idade = idade;
    this.estado = estado;
    this.dizOi = function() {   
        console.log(this.nome +  "Olá");
    }
}

const Kally = new pessoa('Kally', 30, 'Bahia' );
const felipe = new pessoa('felipe', 35, 'Sp');

console.log(Kally);
console.log(felipe);


function vagaDeEmprego(nome, idade, estado,  profissao, hierarquia) {
    this.profissao = profissao;
    this.hierarquia = hierarquia;

    pessoa.call(this, nome, idade, estado);
}

const candidato = new vagaDeEmprego("Heitor", 22, "MG", "Programador front-end", "junior")

console.log(candidato);




function aluno( nome, idade, estado, sala, serie, aprovado) {
    this.sala = sala;
    this.serie = serie;
    let _aprovado = aprovado

    this.getAprovado = function() {
        return _aprovado
    }
    pessoa.call(this, nome, idade, estado);
}

const alunoA = new aluno('Ravel', 18, "ES", 5, "8º ano", true);
alunoA.dizOi();

const alunoB = new aluno ('Havila', 15, 'ES', 2, '6º ano', false);

console.log(alunoA.getAprovado());
console.log(alunoB);


const carroDaKally = {
    modelo: "RAM",
    fabricante: "FCA US LLC",
    anoDeFabricacao: 2021,
    AnoDoModelo: 2025,
    acelerar: function () {
        console.log("raam tchuuuuum");
    }
};

console.log(carroDaKally)