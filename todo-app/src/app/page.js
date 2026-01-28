'use client';
import React, { useState, useEffect} from 'react';

const App = () => {
    const [userInput, setUserInput] = useState('');
    const [list, setList] = useState([]);
    const [editIndex, setEditIndex] = useState(null); // Rastrear o index do item para editar
    const [filter, setFilter] = useState('all'); // Calcular 3 estados: 'all', 'pending' e 'completed'

    // Definir um valor de entrada do user
    const updateInput = (value) => {
        setUserInput(value);
    };

    // Adicionar ou editar item
    const handleAction = () => {
        if (userInput.trim() === '') return; // Evitar adicionar itens vazios

        if (editIndex !== null) {
            // Editar um item existente
            const updatedList = list.map((item, index) => index === editIndex ? { ...item, value: userInput } : item);
            setList(updatedList);
            setEditIndex(null); // Resetar modo de edição
        } else {
            // Adicionar novo item
            const newItem = {
                id: Date.now(),
                value: userInput,
                completed: false,
                createAt: new Date().toISOString(),
            };
            setList([...list, newItem]);
        }

        setUserInput(''); // Limpar campo
    };

    // Função para alternar entre status
    const toggleCompleted = (id) => {
        const updateList = filteredList.map((item) => 
            item.id === id
                ? { ...item, completed: !item.completed }
                : item
        );

        setList(updateList);
    };

    // Função para mostrar data de criação
    const formatDate = (iso) => {
        return new Date(iso).toLocaleDateString('pt-br', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });
    };

    // Função para deletar item da lista usando id
    const deleteItem = (id) => {
        const confirmed = window.confirm('Tem certeza que deseja deletar essa tarefa?');

        if (!confirmed) return;

        const updateList = list.filter((item) => item.id !== id);
        setList(updateList);
    };

    // Função para habilitar o modo de edição
    const startEdit = (index) => {
        setUserInput(list[index].value);
        setEditIndex(index); // Definir o index do item para ser editado
    };

    // Carregar localStorage
    useEffect(() => {
        const savedList = localStorage.getItem('todo-list');

        if (savedList) {
            setList(JSON.parse(savedList));
        }
    }, []);

    // Salvar no localStorage quando a lista mudar
    useEffect(() => {
        localStorage.setItem('todo-list', JSON.stringify(list));
    }, [list]);
    
    // Adicionar filtro
    const filteredList = list.filter((item) => {
        if (filter === 'pending') return !item.completed;
        if (filter === 'completed') return item.completed;
        return true; // all
    })

    return (
        <div
            style={{
                fontFamily: 'Arial, sans-serif',
                maxWidth: '600px',
                margin: '0 auto',
                padding: '20px',
            }}
        >
            <div
                style={{
                    textAlign: 'center',
                    fontSize: '2.5rem',
                    fontWeight: 'bold',
                    marginBottom: '20px',
                    color: 'green',
                }}
            >
                Lucas Ferreira
            </div>
            <div
                style={{
                    textAlign: 'center',
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    marginBottom: '20px',
                }}
            >
                TO DO APP
            </div>
            <div
                style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    marginBottom: '20px' 
                }}
            >
                <input
                    style={{
                        fontSize: '1.2rem',
                        padding: '10px',
                        marginRight: '10px',
                        flexGrow: '1',
                        borderRadius: '4px',
                        border: '1px solid #ccc',
                    }}
                    placeholder={editIndex !== null ? "Edit item..." : "Add item..."}
                    value={userInput}
                    onChange={(e) => updateInput(e.target.value)}
                />
                <button
                    style={{
                        fontSize: '1.2rem',
                        padding: '10px 20px',
                        backgroundColor: '#4caf50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                    }}
                    onClick={handleAction}
                >
                    {editIndex !== null ? 'Update' : 'ADD'}
                </button>
            </div>
            <div
                style={{
                    display: 'flex', 
                    gap: '10px', 
                    marginBottom: '20px'
                }}
            >
                <button onClick={() => setFilter('all')}>
                    Todas
                </button>
                
                <button onClick={() => setFilter('pending')}>
                    Pendente
                </button>
                
                <button onClick={() => setFilter('completed')}>
                    Concluídas
                </button>
            </div>
            <div
                style={{ 
                    background: '#f9f9f9', 
                    padding: '20px', 
                    borderRadius: '8px' 
                }}
            >
                {list.length > 0 ? (
                    filteredList.map((item, index) => (
                        <div
                            key={item.id} // Usar id unico como chave
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: '10px',
                            }}
                        >
                            <span 
                                style={{ 
                                    fontSize: '1.2rem', 
                                    flexGrow: '1', 
                                    textDecoration: item.completed ? 'line-through' : 'none',
                                    opacity: item.completed ? 0.6 : 1,
                                }}
                            >
                                {item.value}
                            </span>
                            <div
                                style={{
                                    fontSize: '0.8rem', 
                                    color: '#777',
                                    marginRight: '10px',
                                }}
                            >
                                Criado em: {formatDate(item.createAt)}
                            </div>
                            <span>
                                <button
                                    style={{
                                        padding: '10px',
                                        backgroundColor: '#f44336',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '8px',
                                        marginRight: '10px',
                                        cursor: 'pointer',
                                    }}
                                    onClick={() => deleteItem(item.id)}
                                >
                                    Deletar
                                </button>
                                <button
                                    style={{
                                        padding: '10px',
                                        backgroundColor: '#2196f3',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '8px',
                                        marginRight: '10px',
                                        cursor: 'pointer',
                                    }}
                                    onClick={() => startEdit(index)}
                                >
                                    Editar
                                </button>
                                <button
                                    style={{
                                        padding: '10px',
                                        backgroundColor: item.completed ? '#4caf50' : '#ff9800',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '8px',
                                        marginRight: '10px',
                                        cursor: 'pointer',
                                    }}
                                    onClick={() => toggleCompleted(item.id)}
                                >
                                    {item.completed ? 'Concluído' : 'Concluir'}
                                </button>
                            </span>
                        </div>
                    ))
                ) : (
                    <div
                        style={{ textAlign: 'center', fontSize: '1.2rem', color: '#777' }}
                    >
                        Nenhum item na lista
                    </div>
                )}
            </div>
        </div>
    );
};

export default App;