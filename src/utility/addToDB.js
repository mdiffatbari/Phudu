const getStroedItem = () => {
    const stroedItemSTR = localStorage.getItem("bookings")

    if(stroedItemSTR){
        const stroedItemData = JSON.parse(stroedItemSTR);
        return stroedItemData;
    }
    else{
        return [];
    }
}

const addToDB = (id) => {
    const stroedItemData = getStroedItem();

    if(stroedItemData.includes(id)){
        alert("Nooooooooooooo");
    }
    else{
        stroedItemData.push(id);
        const data = JSON.stringify(stroedItemData);
        localStorage.setItem("bookings", data)
    }
}

const removeFromDB = (id) => {
    const storedItemData = getStroedItem();
    const updatedData = storedItemData.filter(item => item.toString() !== id.toString());
    localStorage.setItem("bookings", JSON.stringify(updatedData));
};

export {addToDB, getStroedItem, removeFromDB};