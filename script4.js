let num;
let confirm;
do {
    for(let i=0;i<=12;i++){
        console.log(i+"*"+num+"="+(num*i))}
    confirm=prompt("Desea generar otra tabla (yes/no):")
    num=prompt("Ingrese el numero para generar la tabla:")
} while (confirm== "yes");