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

export {addToDB, getStroedItem};