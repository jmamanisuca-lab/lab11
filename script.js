let nota ,contador=0;
for(let i =1;i<=5;i++){
    console.log("Ingresa la nota")
    if(nota<20&&nota>0)
        contador=nota+contador;
}
console.log("El promedio es:"+(contador/5))
