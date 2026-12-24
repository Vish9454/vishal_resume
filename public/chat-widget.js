RESUME_DATA_URL = "https://githubusercontent.com"

def ingest_live_resume() -> int:
    resp = httpx.get(RESUME_DATA_URL, timeout=20.0, follow_redirects=True)
    resp.raise_for_status()
    raw_ts = resp.text

    # Clean TypeScript syntax into readable text lines
    cleaned = re.sub(r'[{}\[\]`;]', ' ', raw_ts)
    lines = [re.sub(r'\s+', ' ', line).strip(" ,\"'") for line in cleaned.splitlines()]
    lines = [l for l in lines if len(l) > 15 and not l.startswith("import ") and not l.startswith("export interface")]

    chunks: List[str] = []
    current = ""
    for line in lines:
        if len(current) + len(line) > 400 and current:
            chunks.append(current.strip())
            current = line
        else:
            current += (" | " if current else "") + line
    if current:
        chunks.append(current.strip())

    qdrant.recreate_collection(
        collection_name=COLLECTION_NAME,
        vectors_config=VectorParams(size=384, distance=Distance.COSINE),
    )

    embeddings = list(embedder.embed(chunks))
    points = [
        PointStruct(id=idx, vector=vec.tolist(), payload={"text": chunk, "chunk_id": idx + 1})
        for idx, (chunk, vec) in enumerate(zip(chunks, embeddings))
    ]
    qdrant.upsert(collection_name=COLLECTION_NAME, points=points)
    return len(points)
