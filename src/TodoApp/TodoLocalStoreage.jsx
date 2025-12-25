const todoKey="reactTodo"
export const getLocalStoreageTodoDate = () => {
  try {
    const raw = localStorage.getItem(todoKey);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.log("Corrupted data. Resetting storage.");
    return [];
  }
}
export const  setLocalStoreageTodoDate=(task)=>{
    return localStorage.setItem(todoKey,JSON.stringify(task))
}