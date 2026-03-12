import React, { useCallback, useEffect, useState } from 'react';
import { QueryContext } from '../../shared/context/filter-context';
import { useDebounce } from '../../shared/hooks/useDebounce';
import { type Run as RunItem } from '../../shared/model/run';
import { createRun, getRuns } from '../../shared/run-api';
import "./Run.css";
import RunForm from './RunForm';
import RunTable from './RunTable';

const Run: React.FC = () => {
    const [runs, setRuns] = useState<RunItem[]>([])
    const [query, setQuery] = useState("")

    const deboucedQuery = useDebounce(query, 500);

    const reload = useCallback((query: string) => {
        const controller = new AbortController();
        const signal = controller.signal;
        getRuns(query, signal).then(setRuns);
        return () => controller.abort();
    }, [])

    useEffect(() => {
        reload(deboucedQuery);
    }, [reload, deboucedQuery]);

    const handleRunSubmitted = (title: string, description: string) => {
        createRun({ title, description }).then(newRun => setRuns([...runs, newRun]));
        reload(deboucedQuery);
    }


    return (
        <QueryContext.Provider value={[query, setQuery]}>
            <div className="run-container">
                <div className="run-header">
                    <h2>Manage Runs</h2>
                    <span>{runs.length} total</span>
                </div>
                <RunForm onSubmit={handleRunSubmitted} />
                <RunTable runs={runs} />
            </div>
        </QueryContext.Provider>
    )
}

export default Run;