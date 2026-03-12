import React, { useContext, useState } from 'react';
import { QueryContext } from '../../shared/context/filter-context';
import "./RunForm.css";
type Props = {
    onSubmit: (title: string, description: string) => void
}

const RunForm: React.FC<Props> = ({ onSubmit }) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const queryState = useContext(QueryContext);

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onSubmit(title, description);
    }

    return (<>
        <form className="run-form" onSubmit={handleSubmit}>
            <div className="field-group">
                <label htmlFor="title">Title</label>
                <input
                    id="title"
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="Morning tempo"
                />
            </div>
            <div className="field-group field-grow">
                <label htmlFor="description">Description</label>
                <input
                    id="description"
                    type="text"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    placeholder="8km progressive run"
                />
            </div>
            <button type="submit">Add run</button>
        </form>
        <div className="search-panel">
            <label htmlFor="search">Search</label>
            <input
                id="search"
                type="text"
                value={queryState![0]}
                onChange={e => queryState![1](e.target.value)}
                placeholder="Find a run by title or description"
            />
        </div>
    </>
    )
}

export default RunForm