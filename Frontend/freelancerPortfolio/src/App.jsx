import React, { useState, useEffect } from 'react';

import axios from 'axios';

const App = () => {
    const [portfolios, setPortfolios] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [skills, setSkills] = useState('');
    const [githubLink, setGithubLink] = useState('');

    useEffect(() => {
        axios.get('http://localhost:5000/api/portfolios')
            .then(res => setPortfolios(res.data))
            .catch(err => console.error(err));
    },[]);

    const handleSubmit = (e) => {
        e.preventDefault();

        const newPortfolio = {
            title,
             description,
            skills: skills.split(',').map(skill => skill.trim()),
            githubLink
        };

        axios.post('http://localhost:5000/api/portfolios', newPortfolio)
            .then(res => {
                alert(res.data.message);
                setPortfolios(prev => [...prev, newPortfolio]);
              setTitle('');
                setDescription('');
             setSkills('');
                setGithubLink('');
            })
            .catch(err => console.error(err));
    };

    const handleDelete = (id) => {
                  axios.delete(`http://localhost:5000/api/portfolios/${id}`)
            .then(res => {
                alert(res.data.message);
                setPortfolios(prev => prev.filter(p => p._id !== id));
            })
            .catch(err => console.error(err));
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
            <h1 style={{ textAlign: 'center' }}>Freelancer Portfolio Builder</h1>

            <section style={{ marginBottom: '20px' }}>
                <h2>Add Portfolio</h2>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required style={{ padding: '5px' }} />
                <input type="text" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} required style={{ padding: '5px' }} />
                    <input type="text" placeholder="Skills (comma-separated)" value={skills} onChange={e => setSkills(e.target.value)} required style={{ padding: '5px' }} />
                <input type="text" placeholder="Github Link" value={githubLink} onChange={e => setGithubLink(e.target.value)} required style={{ padding: '5px' }} />
                    <button type="submit" style={{ padding: '5px', backgroundColor: '#007bff', color: '#fff', border: 'none', cursor: 'pointer' }}>
                        Add Portfolio
                    </button>
                </form>
            </section>

            <section>
                <h2>Portfolios</h2>
                {portfolios.map(portfolio => (
                    <div key={portfolio._id} style={{ border: '1px solid #ccc', borderRadius: '5px', padding: '10px', marginBottom: '10px' }}>
                        <h3>{portfolio.title}</h3>
                        <p>{portfolio.description}</p>
                 <p>Skills: {portfolio.skills.join(', ')}</p>
                        <p><a href={portfolio.githubLink} target="_blank" rel="noopener noreferrer">Github Link</a></p>
                        <button onClick={() => handleDelete(portfolio._id)} style={{ padding: '5px', backgroundColor: 'red', color: '#fff', border: 'none', cursor: 'pointer' }}>
                            Delete
                        </button>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default App;
