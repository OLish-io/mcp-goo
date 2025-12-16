import React, { useState } from 'react';
import { Tool } from '../../types';

export const ToolEditorView: React.FC<{ tool: Tool }> = ({ tool }) => {
  const [inputJson, setInputJson] = useState('{}');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = () => {
    setIsRunning(true);
    setOutput(`Running ${tool.name} with input:\n${inputJson}\n...`);
    setTimeout(() => {
      try {
        JSON.parse(inputJson);
        setOutput(`Execution of ${tool.name} successful.\n\nResult:\n{\n  "status": "success",\n  "timestamp": "${new Date().toISOString()}"\n}`);
      } catch (e) {
        setOutput(`Execution failed: Invalid JSON input.\n\n${(e as Error).message}`);
      }
      setIsRunning(false);
    }, 1500);
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex-shrink-0 mb-4">
        <h1 className="text-2xl font-bold text-main">{tool.name}</h1>
        <p className="text-surface-muted mt-1">{tool.description}</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-grow min-h-0">
        <div className="flex flex-col">
          <h2 className="text-lg font-semibold text-main mb-2">Tool Schema</h2>
          <div className="bg-surface border border-surface-border rounded-md p-4 flex-grow overflow-auto">
            <pre className="text-sm text-main whitespace-pre-wrap">
              {JSON.stringify(tool.schema, null, 2)}
            </pre>
          </div>
        </div>
        <div className="flex flex-col">
          <h2 className="text-lg font-semibold text-main mb-2">Execution Sandbox</h2>
          <div className="bg-surface border border-surface-border rounded-md flex flex-col flex-grow">
            <div className="p-4 border-b border-surface-border">
              <label htmlFor="tool-input" className="block text-sm font-medium text-surface-muted mb-2">Input (JSON)</label>
              <textarea
                id="tool-input"
                className="w-full h-32 p-2 bg-main border border-surface-border rounded-md text-main font-mono text-sm focus:ring-2 focus:ring-accent focus:border-accent outline-none"
                value={inputJson}
                onChange={(e) => setInputJson(e.target.value)}
              />
              <button
                onClick={handleRun}
                disabled={isRunning}
                className="mt-2 px-4 py-2 bg-accent text-accent-fg rounded-md hover:bg-accent-hover disabled:bg-surface-border disabled:cursor-not-allowed transition-colors font-medium"
              >
                {isRunning ? 'Running...' : 'Run Tool'}
              </button>
            </div>
            <div className="p-4 flex-grow overflow-auto">
              <label className="block text-sm font-medium text-surface-muted mb-2">Output & Logs</label>
              <pre className="text-sm text-main whitespace-pre-wrap bg-main p-2 rounded-md h-full font-mono border border-surface-border">
                {output || 'Output will appear here...'}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};