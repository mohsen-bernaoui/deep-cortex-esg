# Deep Cortex: ESG reporting platform

[![CI](https://github.com/mohsen-bernaoui/deep-cortex-esg/actions/workflows/ci.yml/badge.svg)](https://github.com/mohsen-bernaoui/deep-cortex-esg/actions/workflows/ci.yml)

A platform for companies to run their environmental, social and governance (ESG) reporting: company spaces with roles, verification documents, and five-year forecasts from 55 machine learning models. Built during a software engineering internship in 2025. The interface is in French.

![Forecast overview](docs/screenshots/owner-forecasts.png)

The companies and people in the screenshots are made up. The forecasts come from the models in this repository, trained on World Bank data for Tunisia.

## Forecasts you can judge

Each indicator has its own model (ARIMA, gradient boosting and others), served by FastAPI and synced into MongoDB by the API.

- A forecast is called **reliable** only when its model explains at least 70% of the variation it was tested on (R² ≥ 0.7). Today that is 24 of 55.
- Models that do worse than a simple average are marked unusable and their forecast is not shown.
- Each card shows the last measured value, the forecast, the change between them, and can be added to a PDF report.

| One pillar, searchable and filtered by reliability | One model in detail |
| --- | --- |
| ![Social indicators](docs/screenshots/owner-social.png) | ![Model detail](docs/screenshots/owner-model.png) |

## Four roles

### Super administrator

Sees what is waiting (companies to verify, documents to validate, accounts without a company) and reruns the forecasting models.

| Dashboard | Companies |
| --- | --- |
| ![Administrator dashboard](docs/screenshots/admin-dashboard.png) | ![Company list](docs/screenshots/admin-companies.png) |

### Company owner

Reads the forecasts, builds reports, manages employees, uploads verification documents and answers leave, joining and promotion requests. Removing an owner takes a vote from the other owners.

![Employee permissions](docs/screenshots/owner-permissions.png)

### Employee

| Dashboard | Company | Requests |
| --- | --- | --- |
| ![Employee dashboard](docs/screenshots/employee-home.png) | ![Company profile](docs/screenshots/employee-company.png) | ![Promotion and leave requests](docs/screenshots/employee-requests.png) |

### New account

Signs up, then asks to join a company or creates one.

![Choosing a company](docs/screenshots/pending-join.png)

## Run it

You need Docker.

```bash
docker compose up -d --build
```

Open <http://localhost:4900> and sign in as `admin@example.com` with `Demo-pass-2026`, then press **Synchroniser les modèles** on the dashboard to load the forecasts. New accounts can be created from the sign-up page. These credentials and the secrets in `docker-compose.yml` are for local use only.

Uploading documents needs your own [Cloudinary](https://cloudinary.com/) account: set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET`.

## How it fits together

```mermaid
flowchart LR
  web[React app] --> api[Express API]
  api --> mongo[(MongoDB)]
  api --> gw[Model gateway]
  gw --> e[FastAPI: environment, 28 models]
  gw --> s[FastAPI: social, 13 models]
  gw --> g[FastAPI: governance, 14 models]
```

| Folder | Contents |
| --- | --- |
| `api/` | Node.js, Express and MongoDB API for the four roles |
| `web/` | React, TypeScript, Vite, Tailwind and shadcn/ui |
| `models/` | Notebooks, the 55 trained models and the FastAPI service that serves them |
| `gateway/` | Nginx gateway with caching in front of small local language models |
| `rag/` | FastAPI service that writes an analysis of an indicator with a language model and the matching reporting standard |
| `documents/` | Turns standard PDFs into a Chroma vector database and answers questions over it |
| `metrics/` | Small service that copies model results into MongoDB on a schedule |

`docker compose` runs the web app, the API, MongoDB and the model service. The language model, analysis and document services are not part of it and were not re-run when this repository was assembled.

## Access rules

The token only says who is asking; role and company membership are read from the database on every request.

- The administrator area is for administrators.
- Owners and employees reach their own companies, including when an id arrives in the query or the body.
- Nobody obtains a token or changes a password for another account.
- Removing a company owner takes a vote from more than half of the owners, each cast by that owner.

```bash
cd api && npm test -- --test-force-exit   # needs MongoDB on localhost
```

## CI and CD

Every push runs the API tests, builds the web app, checks the Python services and starts the whole stack. On `main`, the images are then published to the GitHub container registry.

## Reporting standards are not included

The retrieval services were written around the GRI Standards, which are copyrighted. Download them from [globalreporting.org](https://www.globalreporting.org/) into an `ESG Documents/` folder.

## Known limits

- Many models are weak: they were trained on short yearly series.
- The permissions screen stores per-employee permissions, but the API does not enforce them yet.
- Email verification and password reset are not implemented.
- The pricing page is a mock-up; there are no payments.
- Automated tests cover the access rules and the reliability score.
