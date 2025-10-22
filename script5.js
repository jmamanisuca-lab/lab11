let monto;
let confirm;
do {
    monto=prompt("Ingrese el monto a retirar:")
if((monto%100)=!0)
    console.log("Se le daran "+(monto/100)+"Billetes de 100")
if((monto%20)=!0)
    console.log("Se le daran"+(monto/20)+"Billetes de 20")
if((monto%50)=¡0)
    console.log("Se le daran"+(monto/50)+"Billetes de 50")
if((monto&10)=!0)
    console.log("Se le daran"+(monto/10)+"Billetes de 10")
 confirm=prompt("¿Desea retirar otro monto? (si/no)")
} while (confirm=="si");
