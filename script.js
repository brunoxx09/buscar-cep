const dadosCEP = {
  cep: "01001-000",
  logradouro: "Praça da Sé",
  complemento: "lado ímpar",
  unidade: "",
  bairro: "Sé",
  localidade: "São Paulo",
  uf: "SP",
  estado: "São Paulo",
  regiao: "Sudeste",
  ibge: "3550308",
  gia: "1004",
  ddd: "11",
  siafi: "7107"
}
 function buscarCEP() {
  document.getElementById("logradouro").value = dadosCEP.logradouro
  document.getElementById("complemento").value = dadosCEP.complemento  
  document.getElementById("bairro").value = dadosCEP.bairro
  document.getElementById("cidade").value = dadosCEP.localidade
  document.getElementById("uf").value = dadosCEP.uf
}

 