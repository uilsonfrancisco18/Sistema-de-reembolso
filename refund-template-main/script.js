//Seleciona os elementos de do formulários
const form = document.getElementById("form");
const amount = document.getElementById("amount");
const expense = document.getElementById("expense");
const category = document.getElementById("category");


//seleciona os elementos da lista. 
const expenselist = document.querySelector("ul");

//Seleciona os elementos do header
const expenseQuantity = document.querySelector("aside header p span");
const expenseTotal = document.querySelector("aside header h2");

//Array para armazenar as despesas
let expenses = [];

//Bloqueaando a entrada de letras no campo de números.
amount.oninput = () => {
    let value = amount.value.replace(/\D/g, "")

//trasnformando o valor em centavos para reais
    value = Number(value) / 100;

    amount.value = formatCurrencyBRL(value);
}

function formatCurrencyBRL(value) {
    //formata o valor em moedas brasileiras
    value = value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    return value;
}
// Captura o evvento de submit do formulário para obter os valores dos campos e criar um novo objeto de despesa
form.onsubmit = (event) => {
   
    //Previne o comportamento padrão do formulário, que é recarregar a página
    event.preventDefault();

    //Cria um novo objeto de despesa com os valores dos campos do formulário
    const newExpense = {
        id : new Date().getTime(),
        expense : expense.value,
        category_id: category.value,
        category_name: category.options[category.selectedIndex].text,
        amount: amount.value,
        created_at: new Date()
    };

    //Adiciona à array
    expenses.push(newExpense);

    //Chama a função que vai adicionar um ítem na lista.
    expenserAdd(newExpense);

    //Atualiza o total
    updateTotals();

    //Limpa o formulário
    form.reset();
}
//Chama a função que vai adicionar um ítem na lista.
function expenserAdd(newExpense) {
    try {
         //Cria o elemento de li para adicinar o item na lista (ul).
        const expenseItem = document.createElement("li");
        expenseItem.classList.add("expense");




        //Cria um ícone da categoria
        const expenseIcon = document.createElement("img");
          expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`);
          expenseIcon.setAttribute("alt", newExpense.category_name);

         
          //Cria a info da dispensa
         




        //Cria o div com as informações
        const expenseInfo = document.createElement("div");
        expenseInfo.classList.add("expense-info");

        const expenseName = document.createElement("strong");
        expenseName.textContent = newExpense.expense;

        const expenseCategory = document.createElement("span");
        expenseCategory.textContent = newExpense.category_name;

        expenseInfo.appendChild(expenseName);
        expenseInfo.appendChild(expenseCategory);

        //Cria o span com o valor
        const expenseAmount = document.createElement("span");
        expenseAmount.classList.add("expense-amount");
        expenseAmount.innerHTML = newExpense.amount;

        //Cria o ícone de remover
        const removeIcon = document.createElement("img");
        removeIcon.setAttribute("src", "img/remove.svg");
        removeIcon.setAttribute("alt", "remover");
        removeIcon.classList.add("remove-icon");

        //Adiciona evento de clique para remover
        removeIcon.addEventListener("click", () => {
            //Remove da array
            expenses = expenses.filter(exp => exp.id !== newExpense.id);
            //Remove do DOM
            expenseItem.remove();
            //Atualiza totais
            updateTotals();
        });

        //Adiciona tudo ao li
        expenseItem.appendChild(expenseIcon);
        expenseItem.appendChild(expenseInfo);
        expenseItem.appendChild(expenseAmount);
        expenseItem.appendChild(removeIcon);

        //Adiciona o li à lista
        expenselist.appendChild(expenseItem);

    } catch (error) {
        alert("Não foi possível atualizar a lista de despesas.")
        console.log(error)
        
    }

}

//Função para atualizar os totais
function updateTotals() {
    const total = expenses.reduce((sum, exp) => {
        //Remove R$ e converte para número
        const value = parseFloat(exp.amount.replace('R$', '').replace(/\./g, '').replace(',', '.'));
        return sum + value;
    }, 0);

    const quantity = expenses.length;

    expenseQuantity.textContent = `${quantity} ${quantity === 1 ? 'despesa' : 'despesas'}`;
    expenseTotal.innerHTML = `<small>R$</small>${total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
}
