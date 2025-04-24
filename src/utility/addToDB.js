const getStroedItem = () => {
    const stroedItemSTR = localStorage.getItem("bookings");

    if (stroedItemSTR) {
        return JSON.parse(stroedItemSTR);
    } else {
        return [];
    }
};

const addToDB = (id) => {
    const storedItemData = getStroedItem();

    if (storedItemData.includes(id)) {
        return { success: false, message: "You have already booked this doctor." };
    } else {
        storedItemData.push(id);
        localStorage.setItem("bookings", JSON.stringify(storedItemData));
        return { success: true };
    }
};

const removeFromDB = (id) => {
    const storedItemData = getStroedItem();
    const updatedData = storedItemData.filter(item => item.toString() !== id.toString());
    localStorage.setItem("bookings", JSON.stringify(updatedData));
};

export { addToDB, getStroedItem, removeFromDB };
