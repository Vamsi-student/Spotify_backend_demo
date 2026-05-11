async function softDelete(model, id) {
    const result = await model.findByIdAndUpdate(
        id,
        { isDeleted: true },
        { new: true }
    );
    
    if (!result) {
        return null;
    }
    
    return result;
}

module.exports = { softDelete };

