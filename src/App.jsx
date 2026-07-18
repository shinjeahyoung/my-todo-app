import { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'List', completed: false, date: new Date().toLocaleString() },
    { id: 2, text: 'Exercise', completed: false, date: new Date().toLocaleString() },
    { id: 3, text: 'Study', completed: false, date: new Date().toLocaleString() },
    { id: 4, text: 'Shopping', completed: false, date: new Date().toLocaleString() }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [selectedTodo, setSelectedTodo] = useState(null); 

  const handleAddTodo = (e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      if (inputValue.trim() === '') return; 
      
      const newTodo = {
        id: Date.now(),
        text: inputValue,
        completed: false,
        date: new Date().toLocaleString() 
      };
      
      setTodos([...todos, newTodo]);
      setInputValue(''); 
    }
  };

  // 💡 수정된 부분: onChange에서 event 객체를 받지 않고 순수하게 데이터만 바꿉니다.
  const handleToggleComplete = (id) => {
    const updatedTodos = todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
  };

  const handleDelete = (id, e) => {
    e.stopPropagation(); 
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleDeleteSelected = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const handleClearAll = () => {
    setTodos([]); 
  };

  const completedCount = todos.filter(todo => todo.completed).length;

  const styles = {
    background: {
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #ce9ffc 10%, #7367f0 100%)', 
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    },
    card: {
      backgroundColor: 'white',
      width: '550px',
      borderRadius: '10px',
      padding: '40px',
      boxShadow: '0 15px 30px rgba(0,0,0,0.2)',
      position: 'relative' 
    },
    title: {
      textAlign: 'center',
      color: '#333',
      marginBottom: '30px',
      fontSize: '32px',
      fontWeight: 'bold'
    },
    inputWrapper: {
      display: 'flex',
      alignItems: 'center',
      backgroundColor: '#ffffff', 
      border: '1px solid #e0e0e0', 
      borderRadius: '8px',
      padding: '12px 15px',
      marginBottom: '20px'
    },
    inputIcon: {
      color: '#888',
      marginRight: '12px',
      cursor: 'pointer',
      fontSize: '20px',
      transform: 'rotate(90deg)'
    },
    input: {
      border: 'none',
      outline: 'none',
      width: '100%',
      fontSize: '16px',
      color: '#333',
      backgroundColor: 'transparent' 
    },
    listWrapper: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      borderTop: '2px solid #f0f0f0'
    },
    listItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '18px 0',
      borderBottom: '1px solid #f0f0f0',
      cursor: 'pointer', 
      transition: 'background-color 0.2s'
    },
    todoLeft: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px'
    },
    checkbox: {
      cursor: 'pointer', 
      transform: 'scale(1.3)',
      accentColor: '#7367f0', 
      backgroundColor: '#ffffff' 
    },
    todoText: (isCompleted) => ({
      fontSize: '16px',
      color: isCompleted ? '#aaa' : '#333',
      textDecoration: isCompleted ? 'line-through' : 'none',
      transition: 'all 0.2s'
    }),
    trashIcon: {
      cursor: 'pointer',
      fontSize: '20px',
      filter: 'grayscale(100%) opacity(60%)',
    },
    footer: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '25px',
      fontSize: '15px',
      color: '#111',
      fontWeight: 'bold'
    },
    buttonGroup: {
      display: 'flex',
      gap: '10px'
    },
    actionBtn: {
      backgroundColor: '#6c757d',
      color: 'white',
      border: 'none',
      padding: '8px 15px',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: 'bold',
      transition: 'background-color 0.2s'
    },
    modalOverlay: {
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.4)', 
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000 
    },
    modalBox: {
      backgroundColor: 'white',
      padding: '30px',
      borderRadius: '10px',
      width: '350px',
      boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
      display: 'flex',
      flexDirection: 'column',
      gap: '15px'
    },
    closeBtn: {
      backgroundColor: '#7367f0',
      color: 'white',
      border: 'none',
      padding: '10px',
      borderRadius: '5px',
      cursor: 'pointer',
      fontWeight: 'bold',
      marginTop: '10px'
    }
  };

  return (
    <div style={styles.background}>
      <div style={styles.card}>
        <h1 style={styles.title}>ToDo List App</h1>

        <div style={styles.inputWrapper}>
          <span style={styles.inputIcon} onClick={handleAddTodo} title="Add Todo">↪</span>
          <input
            type="text"
            style={styles.input}
            placeholder="Please enter your ToDo List"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleAddTodo}
          />
        </div>

        <ul style={styles.listWrapper}>
          {todos.map(todo => (
            <li 
              key={todo.id} 
              style={styles.listItem}
              onClick={() => setSelectedTodo(todo)} 
            >
              <div style={styles.todoLeft}>
                {/* 💡 수정된 부분: onClick={(e) => e.stopPropagation()} 추가 */}
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleComplete(todo.id)} 
                  onClick={(e) => e.stopPropagation()} 
                  style={styles.checkbox} 
                />
                <span style={styles.todoText(todo.completed)}>
                  {todo.text}
                </span>
              </div>
              
              <span 
                style={styles.trashIcon} 
                onClick={(e) => handleDelete(todo.id, e)} 
                title="삭제"
              >
                🗑️
              </span>
            </li>
          ))}
        </ul>

        <div style={styles.footer}>
          <span>Completed Todos : {completedCount}</span>
          <div style={styles.buttonGroup}>
            <button style={styles.actionBtn} onClick={handleDeleteSelected}>Delete selected</button>
            <button style={styles.actionBtn} onClick={handleClearAll}>Clear all</button>
          </div>
        </div>
      </div>

      {selectedTodo && (
        <div style={styles.modalOverlay} onClick={() => setSelectedTodo(null)}>
          <div style={styles.modalBox} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ margin: '0 0 10px 0', color: '#333', borderBottom: '2px solid #f0f0f0', paddingBottom: '10px' }}>
              🔍 세부 정보
            </h2>
            <div style={{ fontSize: '16px', color: '#444' }}>
              <p style={{ margin: '5px 0' }}><strong>할 일:</strong> {selectedTodo.text}</p>
              <p style={{ margin: '5px 0' }}><strong>상태:</strong> {selectedTodo.completed ? '✅ 완료됨' : '🏃 진행 중'}</p>
              <p style={{ margin: '5px 0' }}><strong>작성 일시:</strong> {selectedTodo.date}</p>
            </div>
            <button style={styles.closeBtn} onClick={() => setSelectedTodo(null)}>
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;