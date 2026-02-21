import { Background, Controls, ReactFlow } from "@xyflow/react";
import "./App.css";
import "@xyflow/react/dist/style.css";

function App() {
  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <ReactFlow>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}

export default App;
