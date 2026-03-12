import type { Run } from "../../shared/model/run"
import "./RunTable.css"

interface Props {
    runs: Run[]
}

const RunTable: React.FC<Props> = ({ runs }) => {
    return runs.length ?
        (<div className="run-table-shell">
            <table className="run-table">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Description</th>
                    </tr>
                </thead>
                <tbody>
                    {runs.map((run, index) => (
                        <tr key={run.id ?? `${run.title}-${index}`}>
                            <td>{run.title}</td>
                            <td>{run.description}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>) : <p className="run-empty">No runs found.</p>


}

export default RunTable 