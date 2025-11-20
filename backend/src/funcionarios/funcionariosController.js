
import funcionariosModel from "./funcionariosModel.js";

export const cadastrarFuncionarios = async(req, res) => {
    const {nome, nome_truck_trabalho, email, senha} = req.body

    if(!nome || !nome_truck_trabalho || !email || !senha){
        res.status(404).json({mensagem: "Todos os campods devem ser preenchidos!"})
        return
    }

    const novoFuncionario = {
        nome,
        nome_truck_trabalho,
        email,
        senha
    }

    try {
        const funcionario = await funcionariosModel.create(novoFuncionario);

        res.status(201).json({mensagem: "Funcionário cadastrado com sucesso!"})
        
    } catch (error) {
        console.log(error)
        res.status(500).json({mensagem: "Internal server error"})
    }
};

export const listarFuncionarios = async(req, res) => {

    try {
        const funcionarios = await funcionariosModel.findAll();

        res.status(200).json({funcionarios})
        
    } catch (error) {
        console.log(error)
        res.status(500).json({mensagem: "internal srver error"})
    }
}