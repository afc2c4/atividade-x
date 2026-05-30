function fiboEvenSum(n) {
  let termoAtual = 1;
  let proximoTermo = 2;
  let somaPares = 0;

  while (termoAtual <= n){

    if (termoAtual %2 ===0){
      somaPares += termoAtual;
      // somaPares = somaPares + termoAtual;
    }

    let temporario = termoAtual + proximoTermo;
    termoAtual = proximoTermo;
    proximoTermo = temporario
  }
  return somaPares;
}
