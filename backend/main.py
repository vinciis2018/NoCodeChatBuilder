from fastapi import FastAPI, Form
from fastapi.middleware.cors import CORSMiddleware
import json
import networkx as nx

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: str = Form(...)):
    try:
        pipeline_data = json.loads(pipeline)
        
        nodes = pipeline_data.get('nodes', [])
        edges = pipeline_data.get('edges', [])
        
        G = nx.MultiDiGraph()
        
        # Add nodes
        G.add_nodes_from([n['id'] for n in nodes])
        
        # Add edges
        G.add_edges_from([(e['source'], e['target']) for e in edges])
        
        result = {
            "num_nodes": G.number_of_nodes(),
            "num_edges": G.number_of_edges(),
            "is_dag": nx.is_directed_acyclic_graph(G)
        }

        print(result)
        return result
    except Exception as e:
        return {'status': 'error', 'message': str(e)}
