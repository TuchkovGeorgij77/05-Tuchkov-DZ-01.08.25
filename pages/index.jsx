import { useState } from "react";


class ListItem
{
    text = '';
    id = Math.random();

    constructor(text)
    {
        Object.assign(this, { text });
    }
}


export default function Page()
{
    const [list, setList] = useState([]);
    const add = text => setList(prev => [...prev, new ListItem(text)]);
    const deleteItem = id => setList(prev=>prev.filter(el => id !== el.id));
    

    return <>
        <Form add={add}/>
        <List list={list} deleteItem={deleteItem}/>
    </>
}


function Form({add})
{
    const [value, setValue] = useState('');;
    return <>
        <input value={value} onInput={event=>setValue(event.target.value)}/>
        <button onClick={() => add(value)}>Добавить задачу</button>
    </>
}


/**
 * 
 * @param {object} props
 * @param {ListItem} props.item 
 * @returns {JSX.Element}
 */
function ToDoItem({list, item, deleteItem})
{
    return <li>
        {item.text}
        <button onClick={() => deleteItem(item.id)}>Удалить</button>
    </li>
}


function List({list, deleteItem})
{
    return <>
        <fieldset>
            <ol>
                {list.map(item=><ToDoItem list={list} item={item} deleteItem={deleteItem} />)}
            </ol>
        </fieldset>
    </>
}