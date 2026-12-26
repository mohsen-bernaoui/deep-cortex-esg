# Deep Cortex: ESG reporting platform

A platform for companies to manage their environmental, social and governance (ESG) reporting: company spaces, document collection and validation, indicator dashboards and forecasting models. Built during a software engineering internship in 2025. The interface is in French.

![Administrator dashboard](docs/screenshots/admin-dashboard.png)

| Companies | Verification documents |
| --- | --- |
| ![Company list](docs/screenshots/admin-companies.png) | ![Verification documents](docs/screenshots/owner-documents.png) |

The companies and people in the screenshots are made up.

## What is in here

| Folder | Contents |
| --- | --- |
| `api/` | Node.js, Express and MongoDB API for administrators, company owners and employees |
| `web/` | React, TypeScript, Vite, Tailwind and shadcn/ui front end |
| `models/` | Forecasting experiments (notebooks, 10 trained models) on World Bank data for Tunisia, and FastAPI serving for the E, S and G groups with Docker and Kubernetes files |
| `gateway/` | Nginx gateway with caching in front of small local language models |
| `rag/` | FastAPI service that writes an analysis of an indicator using a language model and the matching reporting standard |
| `documents/` | Turns standard PDFs into a Chroma vector database and serves questions over it |
| `metrics/` | Small service that copies model results into MongoDB on a schedule |

## Run the platform

```bash
docker compose up -d --build
```

Open <http://localhost:4900> and sign in as `admin@example.com` with `Demo-pass-2026`. New accounts can be created from the sign-up page. These credentials and the secrets in `docker-compose.yml` are for local use only.

Uploading documents needs your own [Cloudinary](https://cloudinary.com/) account: set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET`.

`docker compose` starts the platform only. The model, language-model and document services are not part of it and were not re-run when this repository was assembled.

## Access rules

The token only says who is asking; role and company membership are read from the database on every request.

- The administrator area is for administrators.
- Owners and employees reach their own companies, including when an id arrives in the query or the body.
- Nobody obtains a token or changes a password for another account.
- Removing a company owner takes a vote from more than half of the owners, each cast by that owner.

```bash
cd api && npm test -- --test-force-exit   # needs MongoDB on localhost
```

## Reporting standards are not included

The retrieval services were written around the GRI Standards, which are copyrighted. Download them from [globalreporting.org](https://www.globalreporting.org/) into an `ESG Documents/` folder.

## Known limits

- The permissions screen stores per-employee permissions, but the API does not enforce them yet.
- Email verification and password reset are not implemented.
- The pricing page is a mock-up; there are no payments.
- Automated tests cover the access rules only.
- Notebooks and model files are kept as they were at the end of the internship.
