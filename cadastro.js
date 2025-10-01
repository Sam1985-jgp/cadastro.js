<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Sistema de Cadastro</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f5f5f5;
      padding: 20px;
    }
    form {
      background: #fff;
      padding: 20px;
      border-radius: 8px;
      width: 320px;
      box-shadow: 0 2px 6px rgba(0,0,0,0.1);
    }
    label {
      font-weight: bold;
      display: block;
      margin-top: 10px;
    }
    input {
      width: 100%;
      padding: 8px;
      margin-top: 4px;
      box-sizing: border-box;
    }
    .error {
      color: red;
      font-size: 13px;
    }
    .success {
      color: green;
      font-weight: bold;
      margin-top: 15px;
    }
    button {
      margin-top: 15px;
      padding: 10px;
      width: 100%;
      background: #4CAF50;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
    }
    button:hover {
      background: #45a049;
    }
  </style>
</head>
<body>
  <h2>Cadastro de Usuário</h2>
  <form id="cadastroForm">
    <label for="nome">Nome:</label>
    <input type="text" id="nome">
    <div id="erroNome" class="error"></div>

    <label for="usuario">Usuário:</label>
    <input type="text" id="usuario">
    <div id="erroUsuario" class="error"></div>

    <label for="senha">Senha:</label>
    <input type="password" id="senha">
    <div id="erroSenha" class="error"></div>

    <label for="email">Email:</label>
    <input type="email" id="email">
    <div id="erroEmail" class="error"></div>

    <label for="idade">Idade/Data de Nascimento:</label>
    <input type="number" id="idade" placeholder="Ex: 18">
    <div id="erroIdade" class="error"></div>

    <button type="submit">Cadastrar</button>
    <div id="sucesso" class="success"></div>
  </form>

  <script>
    document.getElementById("cadastroForm").addEventListener("submit", function(event) {
      event.preventDefault(); 
        
      document.querySelectorAll(".error").forEach(el => el.textContent = "");
      document.getElementById("sucesso").textContent = "";

      const nome = document.getElementById("nome").value.trim();
      const usuario = document.getElementById("usuario").value.trim();
      const senha = document.getElementById("senha").value.trim();
      const email = document.getElementById("email").value.trim();
      const idade = document.getElementById("idade").value.trim();

      try {
        
        if (!nome) throw {campo: "erroNome", msg: "O nome é obrigatório."};
        if (!usuario) throw {campo: "erroUsuario", msg: "O usuário é obrigatório."};
        if (usuario.length < 4) throw {campo: "erroUsuario", msg: "O usuário deve ter no mínimo 4 caracteres."};
        if (!senha) throw {campo: "erroSenha", msg: "A senha é obrigatória."};
        if (senha.length < 6) throw {campo: "erroSenha", msg: "A senha deve ter no mínimo 6 caracteres."};
        if (!email) throw {campo: "erroEmail", msg: "O email é obrigatório."};
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw {campo: "erroEmail", msg: "Formato de email inválido."};
        if (!idade) throw {campo: "erroIdade", msg: "A idade é obrigatória."};
        if (isNaN(idade) || idade < 18) throw {campo: "erroIdade", msg: "Você precisa ter 18 anos ou mais."};

        
        document.getElementById("sucesso").textContent = "Cadastro realizado com sucesso!";
      } catch (erro) {
        if (erro.campo) {
          document.getElementById(erro.campo).textContent = erro.msg;
        } else {
          alert("Erro inesperado: " + erro);
        }
      }
    });
  </script>
</body>
</html>
