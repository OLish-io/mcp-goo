import React, { useState, useEffect } from 'react';
import { ApiEndpoint } from '../../types';
import { Clock, Trash } from '../Icons';

const getMethodColor = (method: ApiEndpoint['method']) => {
    switch(method) {
        case 'GET': return 'text-green-500';
        case 'POST': return 'text-accent';
        case 'PUT': return 'text-amber-500';
        case 'DELETE': return 'text-red-500';
        default: return 'text-surface-muted';
    }
}

interface HistoryItem {
    id: string;
    timestamp: number;
    status: number;
    body: string;
    response: string;
}

export const ApiTesterView: React.FC<{ endpoint: ApiEndpoint }> = ({ endpoint }) => {
    const [response, setResponse] = useState<string | null>(null);
    const [status, setStatus] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);
    const [body, setBody] = useState('{}');
    const [history, setHistory] = useState<HistoryItem[]>([]);

    useEffect(() => {
        // Load history from local storage specifically for this endpoint
        const storedHistory = localStorage.getItem(`api-history-${endpoint.id}`);
        if (storedHistory) {
            try {
                setHistory(JSON.parse(storedHistory));
            } catch (e) {
                console.error("Failed to parse history", e);
            }
        } else {
            setHistory([]);
        }
        
        // Reset state when endpoint changes
        setResponse(null);
        setStatus(null);
        setBody('{}');
    }, [endpoint.id]);

    const saveHistory = (newItem: HistoryItem) => {
        const updatedHistory = [newItem, ...history].slice(0, 20); // Keep last 20
        setHistory(updatedHistory);
        localStorage.setItem(`api-history-${endpoint.id}`, JSON.stringify(updatedHistory));
    };

    const clearHistory = () => {
        setHistory([]);
        localStorage.removeItem(`api-history-${endpoint.id}`);
    };

    const deleteHistoryItem = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        const updatedHistory = history.filter(item => item.id !== id);
        setHistory(updatedHistory);
        localStorage.setItem(`api-history-${endpoint.id}`, JSON.stringify(updatedHistory));
    };

    const loadHistoryItem = (item: HistoryItem) => {
        setBody(item.body);
        setResponse(item.response);
        setStatus(item.status);
    };

    const handleSendRequest = () => {
        setLoading(true);
        setResponse(null);
        setStatus(null);

        setTimeout(() => {
            let mockStatus = 200;
            let mockResponse = {};

            switch(endpoint.method) {
                case 'GET':
                    mockStatus = 200;
                    mockResponse = { data: [{ id: 'user-1', name: 'Test User' }], total: 1 };
                    break;
                case 'POST':
                    mockStatus = 201;
                    // Echo back the parsed body to simulate a real creation response
                    let parsedBody = {};
                    try { parsedBody = JSON.parse(body); } catch(e) {}
                    mockResponse = { message: 'Resource created', data: { id: `user-${Math.floor(Math.random() * 100)}`, ...parsedBody } };
                    break;
                case 'PUT':
                    mockStatus = 200;
                    let parsedPutBody = {};
                    try { parsedPutBody = JSON.parse(body); } catch(e) {}
                    mockResponse = { message: 'Resource updated', data: parsedPutBody };
                    break;
                case 'DELETE':
                    mockStatus = 204;
                    mockResponse = {};
                    break;
            }
            
            const responseStr = JSON.stringify(mockResponse, null, 2);
            setStatus(mockStatus);
            setResponse(responseStr);
            setLoading(false);

            // Add to history
            const newItem: HistoryItem = {
                id: Date.now().toString(),
                timestamp: Date.now(),
                status: mockStatus,
                body: body,
                response: responseStr
            };
            saveHistory(newItem);

        }, 1200);
    }

    return (
        <div className="p-6 h-full flex flex-col text-main">
            <div className="flex-shrink-0 mb-4">
                <h1 className="text-2xl font-bold text-main truncate">{endpoint.description}</h1>
                <div className="flex items-center space-x-2 mt-2 p-2 bg-surface border border-surface-border rounded-md">
                    <span className={`font-bold text-sm ${getMethodColor(endpoint.method)}`}>{endpoint.method}</span>
                    <span className="text-main font-mono flex-grow">{endpoint.path}</span>
                    <button onClick={handleSendRequest} disabled={loading} className="px-4 py-1 bg-accent text-accent-fg rounded-md hover:bg-accent-hover disabled:bg-surface-border disabled:cursor-not-allowed transition-colors">
                        {loading ? 'Sending...' : 'Send'}
                    </button>
                </div>
            </div>

            <div className="flex-grow grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
                
                {/* History Column */}
                <div className="hidden lg:flex flex-col min-h-0">
                     <div className="flex items-center justify-between mb-2">
                        <h2 className="text-lg font-semibold text-main flex items-center">
                            <Clock className="w-4 h-4 mr-2" />
                            History
                        </h2>
                        {history.length > 0 && (
                            <button onClick={clearHistory} className="text-xs text-red-500 hover:text-red-400 flex items-center">
                                <Trash className="w-3 h-3 mr-1" />
                                Clear
                            </button>
                        )}
                     </div>
                     <div className="bg-surface border border-surface-border rounded-md flex-grow overflow-y-auto p-2 space-y-2">
                        {history.length === 0 ? (
                            <div className="text-center text-surface-muted text-sm py-8">
                                No recent requests.
                            </div>
                        ) : (
                            history.map(item => (
                                <div 
                                    key={item.id} 
                                    onClick={() => loadHistoryItem(item)}
                                    className="p-3 bg-main/50 rounded border border-surface-border hover:bg-surface-hover cursor-pointer group transition-colors relative"
                                >
                                    <div className="flex justify-between items-start">
                                        <div className="flex items-center space-x-2">
                                            <span className={`text-xs font-bold ${item.status >= 400 ? 'text-red-500' : 'text-green-500'}`}>
                                                {item.status}
                                            </span>
                                            <span className="text-xs text-surface-muted">
                                                {new Date(item.timestamp).toLocaleTimeString()}
                                            </span>
                                        </div>
                                        <button 
                                            onClick={(e) => deleteHistoryItem(item.id, e)}
                                            className="text-surface-muted hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity absolute top-2 right-2"
                                            title="Delete"
                                        >
                                            <Trash className="w-3 h-3" />
                                        </button>
                                    </div>
                                    {endpoint.method !== 'GET' && endpoint.method !== 'DELETE' && (
                                        <div className="mt-1 text-xs text-surface-muted truncate font-mono opacity-70">
                                            {item.body.substring(0, 40)}{item.body.length > 40 && '...'}
                                        </div>
                                    )}
                                </div>
                            ))
                        )}
                     </div>
                </div>

                {/* Request Column */}
                <div className="flex flex-col">
                     <h2 className="text-lg font-semibold text-main mb-2">Request</h2>
                     <div className="bg-surface border border-surface-border rounded-md flex-grow flex flex-col">
                        <div className="p-2 border-b border-surface-border text-sm">
                            <button className="px-3 py-1 bg-surface-hover rounded-md text-main">Body</button>
                            <button className="px-3 py-1 ml-2 rounded-md text-surface-muted hover:bg-surface-hover hover:text-main">Headers</button>
                            <button className="px-3 py-1 ml-2 rounded-md text-surface-muted hover:bg-surface-hover hover:text-main">Params</button>
                        </div>
                        <div className="p-4 flex-grow">
                            <textarea 
                                className="w-full h-full p-2 bg-main border border-surface-border rounded-md text-main font-mono text-sm resize-none focus:ring-1 focus:ring-accent outline-none"
                                value={body}
                                onChange={e => setBody(e.target.value)}
                                disabled={endpoint.method === 'GET' || endpoint.method === 'DELETE'}
                                placeholder={endpoint.method === 'GET' || endpoint.method === 'DELETE' ? 'No body for this method' : 'Enter JSON body...'}
                            />
                        </div>
                     </div>
                </div>

                {/* Response Column */}
                <div className="flex flex-col">
                    <h2 className="text-lg font-semibold text-main mb-2">Response</h2>
                    <div className="bg-surface border border-surface-border rounded-md flex-grow flex flex-col">
                        <div className="p-2 border-b border-surface-border text-sm font-semibold">
                            {status && (
                                <span className={status >= 400 ? 'text-red-500' : 'text-green-500'}>
                                    Status: {status}
                                </span>
                            )}
                        </div>
                        <div className="p-4 flex-grow overflow-auto">
                            <pre className="text-sm text-main whitespace-pre-wrap font-mono">
                                {loading ? 'Loading...' : response || 'Response will appear here...'}
                            </pre>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}