# Local Model Setup for Hermes

This guide covers how to configure Hermes Agent to use local LLM providers like Ollama and OpenCode, with proper tool support and model selection.

## Problem
When setting up custom providers (Ollama, OpenCode), Hermes may not automatically discover models in the selector UI. This requires manual configuration of the model catalog.

## Solution

### 1. Add Custom Providers to config.yaml

```yaml
custom_providers:
  - name: ollama
    base_url: http://127.0.0.1:11434/v1
    api_key: ""
  - name: opencode
    base_url: http://127.0.0.1:3000/v1
    api_key: ""
```

**Important:** Must be a YAML list, not a quoted JSON string.

### 2. Populate Model Catalog Locally

Hermes may not auto-discover custom provider models. Manually add them:

```python
import yaml, requests, json
from pathlib import Path

# Load current config
path = Path('/Users/logan/.hermes/config.yaml')
with open(path) as f: cfg = yaml.safe_load(f)

# Fetch Ollama models
resp = requests.get('http://127.0.0.1:11434/api/tags', timeout=5)
ollama_models = resp.json().get('models', [])

# Create model_catalog section
catalog = {
    'enabled': True,
    'url': 'https://hermes-agent.nousresearch.com/docs/api/model-catalog.json',
    'ttl_hours': 24,
    'providers': {}
}

# Add each Ollama model
for m in ollama_models:
    name = m['name']
    ref = f'ollama/{name}'
    catalog['providers'][ref] = {
        'provider': 'ollama',
        'name': name,
        'context_length': 4096,
        'capabilities': ['chat', 'tools']  # For devstral/codestral
    }

cfg['model_catalog'] = catalog
cfg['model']['default'] = 'ollama/devstral:latest'
cfg['model']['provider'] = 'ollama'

# Save back
with open(path, 'w') as f: yaml.dump(cfg, f, default_flow_style=False, sort_keys=False)
```

### 3. Disable Remote Catalog (Optional)

To force Hermes to use only your local definitions:

```yaml
model_catalog:
  enabled: false
```

### 4. Set Model Aliases

```bash
hermes config set model.aliases.devstral "ollama/devstral:latest"
hermes config set model.aliases.codestral "ollama/codestral:latest"
hermes config set model.aliases.qwen "ollama/qwen3.5:latest"
```

## Model Selection Strategy

### Strong Local Models (Recommended)
- **devstral:latest** (14GB) - Tool-aware, designed for agentic workloads
- **codestral:latest** (12GB) - Code-focused with tool support
- **qwen3.5:latest** (6.6GB) - Balanced capability and resource usage

### Weaker Models (Avoid for Agent Workloads)
- **phi3:mini** (2.2GB) - Too weak for complex agent tasks, causes softlocks
- **mistral-large:latest** (73GB) - Powerful but may choke machines on lower-end hardware

### Verification
```bash
# Check model availability
hermes doctor

# Test a tool-enabled request
hermes chat -q "List all .py files in the current directory." -m $devstral
```

## Troubleshooting

### Ollama Endpoint Not Responding
```bash
# Check if Ollama is running
ps aux | grep ollama

# Start if not running
ollama serve

# Verify endpoint
curl -s http://127.0.0.1:11434/v1/models
```

### OpenCode Server
```bash
# Start OpenCode server
opencode serve

# Default endpoint: http://127.0.0.1:3000/v1
```

### Model Selector Still Empty
1. Ensure `custom_providers` is a YAML list (not string)
2. Verify `model_catalog.enabled: false` to disable remote fetching
3. Run `hermes doctor` to refresh providers
4. Check for typos in model names/ref formats

## Best Practices
- Always use tool-aware models (devstral, codestral) for agent work
- Avoid phi3:mini for complex tasks - it causes softlocks
- Use aliases for quick model switching
- Monitor resource usage with larger models
- Test tool support before committing to a model for production use