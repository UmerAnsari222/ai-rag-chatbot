/**
 * Implementation Plan
 * Stage 1: Indexing
 * 1. Load company documents (PDFs, Word files, etc.) -> complete
 * 2. Chunk documents into smaller sections -> complete
 * 3. Generate vector embeddings -> complete
 * 4. Store embeddings in a vector database -> complete
 *
 * Stage 2: Chatbot Setup
 * 1. Setup LLM -> complete
 * 2. Add retrieval step -> complete
 * 3. Pass input + retrieved context to LLM
 * 4. Generate and return response
 * */

import "dotenv/config";

import { indexTheDocument } from "./prepare.js";

const filePath = "./cg-internal-docs.pdf";
indexTheDocument(filePath);
