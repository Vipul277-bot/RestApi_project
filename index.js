const API_URL = "https://crudcrud.com/api/1ce109163c9e4f34b4ae0c8c28366e9b/vegshop";

// CREATE
async function handleSubmit(event){
    event.preventDefault();

    let Name = document.getElementById("Name").value;
    let Price = document.getElementById("Price").value;
    let Quantity = document.getElementById("Quantity").value;

    if(Name === "" || Price === "" || Quantity === ""){
        alert("Fill all fields");
        return;
    }

    let veg = { Name, Price, Quantity };

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(veg)
    });

    displayData();

    document.getElementById("Name").value="";
    document.getElementById("Price").value="";
    document.getElementById("Quantity").value="";
}


// READ
async function displayData(){
    let res = await fetch(API_URL);
    let data = await res.json();

    let list = document.getElementById("data");
    list.innerHTML = "";

    document.getElementById("totalCount").innerText = data.length;

    data.forEach(item => {

        let li = document.createElement("li");

        // TEXT
        let text = document.createElement("span");
        text.innerText = `${item.Name} - ₹${item.Price} - Available: ${item.Quantity}kg `;

        
        let buyInput = document.createElement("input");
        buyInput.type = "number";
        buyInput.placeholder = "Enter kg";
        buyInput.style.width = "70px";


        let editBtn = document.createElement("button");
        editBtn.innerText = "Buy";
        editBtn.style.marginLeft = "5px";

        editBtn.onclick = async function(){

            let buyQty = Number(buyInput.value);
            let currentQty = Number(item.Quantity);

            if(!buyQty || buyQty <= 0){
                alert("Enter valid quantity");
                return;
            }

            if(buyQty > currentQty){
                alert("Not enough stock");
                return;
            }

            let updatedVeg = {
                Name: item.Name,
                Price: item.Price,
                Quantity: currentQty - buyQty
            };

            await fetch(`${API_URL}/${item._id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedVeg)
            });

            displayData();
        };

    
        let delBtn = document.createElement("button");
        delBtn.innerText = "Delete";
        delBtn.style.marginLeft = "5px";

        delBtn.onclick = async function(){
            await fetch(`${API_URL}/${item._id}`, {
                method: "DELETE"
            });
            displayData();
        };

        li.appendChild(text);
        li.appendChild(buyInput);
        li.appendChild(editBtn);
        li.appendChild(delBtn);

        list.appendChild(li);
    });
}

window.onload = displayData;