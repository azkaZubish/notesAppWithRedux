import axios from 'axios'


const base_url = 'http://localhost:3001/notes'



const getData = async () => {
    const response = await axios.get(base_url)
    return response.data
}

const addData = async (data) => {
    const object = {content : data, important: false}
    const response = await axios.post(base_url, object);
    return response.data;
}

const toggleImp = async (note) => {
    const changedNote = {...note, important : !note.important}
    const response = await axios.patch(`${base_url}/${note.id}`, changedNote)
    return response.data;
}

export default { getData, addData, toggleImp }

