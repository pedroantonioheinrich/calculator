const screen = document.querySelector(".screen-span")
const btns = [...document.querySelectorAll(".btn")]

let numA = ''
let numB = ''
let temp = ''
let temp2 = ''
let temp3 = ''
let operator = ''
let operatorCounter = 0



for(let i = 0; i < btns.length; i++){
    btns[i].addEventListener('click', ()=>{
        if(btns[i].value >= 0 && btns[i].value <= 9){
            if(numA === '' || operator === '' && btns[i].value != '='){
                console.log(`O TIPO INICIAL DE NUM A: ${typeof btns[i].value}`)
                numA += btns[i].value                
                screen.textContent = ''
                screen.textContent += numA
                console.log(`NUM DIGITADO: ${btns[i].value}`)
                console.log(`NUM A: ${numA} tipo: ${typeof numA} | NUM B: ${numB} ${typeof numB} | TEMP: ${temp} ${typeof temp} | OPERADOR: ${operator}`)
            }else if(numA != '' && operator != '' && btns[i].value != '='){
                console.log(`O TIPO INICIAL DE NUM B: ${typeof btns[i].value}`)
                numB += btns[i].value 
                temp2 += btns[i].value   
                temp3 = temp2
                temp2 = ''          
                screen.textContent += temp3
                console.log(screen.textContent)
                console.log(`NUM DIGITADO: ${btns[i].value}`)
                console.log(`NUM A: ${numA} tipo: ${typeof numA} | NUM B: ${numB} ${typeof numB} | TEMP: ${temp} ${typeof temp} | OPERADOR: ${operator}`)
            }
        }else if(btns[i].value === 'c'){
            numA = ''
            numB = ''
            temp = ''
            operator = ''
            console.clear()
            screen.textContent = 0
        }else if(operatorCounter < 1){
            if(btns[i].value === '%' || btns[i].value === '/' || btns[i].value === '*' || btns[i].value === '+' || btns[i].value === '-' || btns[i].value === '.'){
                operator = btns[i].value
                operatorCounter++
                screen.textContent += ' ' + operator + ' '
                console.log(`OPERADOR DIGITADO: ${btns[i].value}`)
                console.log(`NUM A: ${numA} tipo: ${typeof numA} | NUM B: ${numB} ${typeof numB} | TEMP: ${temp} ${typeof temp} | OPERADOR: ${operator}`)
            }
            
        }else if(btns[i].value === '='){
            if(operator === '+'){
                temp = Number(numA) + Number(numB)
                screen.textContent = temp
                numA = temp
                console.log(`TEMP atualizado: ${temp}`)
                console.log(`TAMANHO CHAR DE TEMP ${temp.length}`)
                numB = ''
                temp = ''
                operator = ''
                operatorCounter = 0
                console.log(`NUM A: ${numA} tipo: ${typeof numA} | NUM B: ${numB} ${typeof numB} | TEMP: ${temp} ${typeof temp} | OPERADOR: ${operator}`)
            }else if(operator === '-'){
                temp = Number(numA) - Number(numB)
                screen.textContent = temp
                numA = temp
                numB = ''
                temp = ''
                operator = ''
                operatorCounter = 0
                if(numA < 0){
                    screen.textContent = "< Zero!"
                    numA = ''
                    numB = ''
                    temp = ''
                    operator = ''
                }
                console.log(`NUM A: ${numA} tipo: ${typeof numA} | NUM B: ${numB} ${typeof numB} | TEMP: ${temp} ${typeof temp} | OPERADOR: ${operator}`)
            }else if(operator === '/'){
                temp = parseFloat(Number(numA) / Number(numB))
                screen.textContent = temp
                numA = temp
                numB = ''
                temp = ''
                operator = ''
                operatorCounter = 0
                console.log(`NUM A: ${numA} tipo: ${typeof numA} | NUM B: ${numB} ${typeof numB} | TEMP: ${temp} ${typeof temp} | OPERADOR: ${operator}`)
            }else if(operator === '*'){
                temp = Number(numA) * Number(numB)
                screen.textContent = temp
                numA = temp
                numB = ''
                temp = ''
                operator = ''
                operatorCounter = 0
                console.log(`NUM A: ${numA} tipo: ${typeof numA} | NUM B: ${numB} ${typeof numB} | TEMP: ${temp} ${typeof temp} | OPERADOR: ${operator}`)
            }
            
        }
    })
}
