
//step-1 gets all elements

const totalEl=document.getElementById("total");
const expenseForm=document.getElementById("expense-form");
const expenseList=document.getElementById("expense-list");
const expenseName=document.getElementById("expense-name");
const expenseAmount=document.getElementById("expense-amount");
const expenseCategory=document.getElementById("expense-category");
const filterBtn=document.querySelectorAll("filter-btn");

//step-2 

let expense=JSON.parse(localStorage.getItem('expenses'))??[];

let currentFilter='All';

expenseForm.addEventListener('submit',function(e){
  console.log("h");
    e.preventDefault();
  const name=expenseName.value;
  const amount=expenseAmount.value;
  const category=expenseCategory.value;

  const newExpense={
    id:Date.now(),
    name:name,
    amount:amount,
    category:category,
  };
  expense.push(newExpense);
  localStorage.setItem('expenses',JSON.stringify(expense));
  renderExpenses();

  expenseName.value="";
  expenseAmount.value="";
  

});

const addBtn=document.getElementById('add-btn');
addBtn.addEventListener('click',function(){
  expenseForm.classList.remove('hidden');
});

function renderExpenses(){

  expenseList.innerHTML="";

  const filtered=currentFilter==='All' ? expense : expense.filter((e)=>e.category===currentFilter);

  filtered.forEach(element => {

    const card=document.createElement('div');

    card.className='border rounded-2xl flex flex-col py-4 gap-2 justify-center items-center  bg-white/20 backdrop-blur';

    card.innerHTML=`
     <h2>${element.name}</h2>
     <p>${element.amount}</p>
     <button onclick="deleteExpense(${element.id})">Delete</button>
    `;
    expenseList.appendChild(card);
  });

  const total=filtered.reduce((acc,curr)=>acc+Number(curr.amount),0);
  totalEl.innerHTML=`Total:${total}`;
};

function deleteExpense(id){
   expense=expense.filter((item)=>(item.id !== id));

   localStorage.setItem('expenses',JSON.stringify(expense));

   renderExpenses();
}

filterBtn.forEach(btn=>{
  btn.addEventListener('click',function(){
    currentFilter=btn.dataset.category;
    renderExpenses();
  });
});



