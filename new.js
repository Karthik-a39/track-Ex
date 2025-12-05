
const desInput=document.getElementById("description");
const amountInput=document.getElementById("amount");
const dateInput=document.getElementById("date");
const categoryInput=document.getElementById("category");
const but=document.getElementById("addex");
const expenseList=document.getElementById("expenseList");
const totalEx=document.getElementById("totalEXpense");
const searchBar=document.getElementById("search");

let expenses=JSON.parse(localStorage.getItem("expenses")) || [];

const addExpense=()=>{
    const des=desInput.value.trim();
    const amt=amountInput.value;
    const date1=dateInput.value;
    const category1=categoryInput.value;
    let editExpense=null;
    if(!des || !amt || !date1 || !category1){
        alert("please fill all feilds");
        return;
    }
    if(editExpense!==null)
    {
        expenses[editExpense]={des,amt,date1,category1};
        editExpense=null;
        but.textContent="Add Expense";
    }
    else{
        expenses.push({des,amt,date1,category1});
    }
    desInput.value="";
    amountInput.value="";
    dateInput.value="";
    categoryInput.value="";
    updateExpense();
}

const updateExpense=(list= expenses)=>{
    expenseList.innerHTML="";
    let total=0;
    if(list.length===0)
    {
        const li=document.createElement("li");
        li.className="text-center font-semibold text-gray-500 py-4";
        li.innerText="No expenses are added yet (OR) expense is not found!";
        expenseList.appendChild(li);
    }
    list.forEach((exp,index)=>{
        total+=parseFloat(exp.amt);
        const li=document.createElement("li");
        
        li.className="mt-5 bg-white p-3 rounded flex justify-between items-center shadow";
        li.innerHTML=` 
                 <div >
                     <p class="font-semibold">${exp.des}</p>
                     <p class="text-sm text-gray-500"> ${exp.category1} | ${exp.date1} | $${exp.amt} </p>
                 </div>
                 <div class="flex flex-col space-y-3 ">
                  <button onclick="editExpense(${index})" class="bg-yellow-500  px-4 py-1 rounded-md text-sm font-semibold hover:bg-yellow-600">Edit</button>
                 <button onclick="deleteExpense(${index})" class="bg-red-500 px-2 py-1 rounded-md text-sm font-semibold hover:bg-red-600">Delete</button></div>`;
        expenseList.appendChild(li);

    });
    totalEx.innerText=total.toFixed(2);
    localStorage.setItem("expenses",JSON.stringify(expenses));

}

const deleteExpense=(index)=>{

    if(confirm("Are you want to delete this Expense?")){
        expenses.splice(index,1);
        updateExpense();
    }
}
window.deleteExpense=deleteExpense;

const editExpense=(index)=>{
    const ex=expenses[index];
    desInput.value=ex.des;
    amountInput.value=ex.amt;
    dateInput.value=ex.date1;
    categoryInput.value=ex.category1;
    editingEx=index;
    but.textContent="update Expense";
    setTimeout(()=>{
        location.reload();
    },7000);
    
    
}
window.editExpense=editExpense;
searchBar.addEventListener("input", () => {
    const searchText = searchBar.value.toLowerCase();

    const filtered = expenses.filter((exp) => {
        return (
            exp.des.toLowerCase().includes(searchText) ||
            exp.category1.toLowerCase().includes(searchText) ||
            exp.date1.includes(searchText) ||
            exp.amt.includes(searchText)
        );
    });

    updateExpense(filtered); // display only filtered results
});

but.addEventListener("click",addExpense);
updateExpense();