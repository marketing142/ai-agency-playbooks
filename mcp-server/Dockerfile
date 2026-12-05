FROM python:3.12-slim
WORKDIR /app
COPY plugins ./plugins
COPY mcp-server ./mcp-server
RUN pip install --no-cache-dir -r mcp-server/requirements.txt
ENV PORT=8000
EXPOSE 8000
CMD ["python", "mcp-server/server.py"]
