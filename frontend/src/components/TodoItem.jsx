function TodoItem({ todo, onToggle, onDelete }) {
    return (
        <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <span onClick={() => onToggle(todo._id, !todo.completed)} style={{ cursor: 'pointer', flex: 1, textAlign: 'left' }}>
                {todo.title}
            </span>
            <div className="actions">
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => onToggle(todo._id, !todo.completed)}
                />
                <button className="delete-btn" onClick={() => onDelete(todo._id)}>
                    Delete
                </button>
            </div>
        </div>
    );
}

export default TodoItem;
