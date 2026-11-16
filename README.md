<h1 align="center">Dhiraj Shrestha</h1>

<p align="center"><b>Computer Engineering Student | Backend &amp; Systems Engineering</b></p>

<p align="center">
Computer Engineering student at IOE, Pulchowk Campus, with an interest in backend development, systems programming, and distributed systems. I enjoy understanding how software works beneath the surface and applying that knowledge through practical projects.
</p>

<p align="center">
  <a href="#about">About</a> &nbsp;|&nbsp;
  <a href="#technical-stack">Technical Stack</a> &nbsp;|&nbsp;
  <a href="#selected-project">Selected Project</a> &nbsp;|&nbsp;
  <a href="#current-learning">Current Learning</a> &nbsp;|&nbsp;
  <a href="#contact">Contact</a>
</p>

---

## About

- Pursuing a B.E. in Computer Engineering at IOE, Pulchowk Campus.
- Building **Taskflow**, a backend task-processing platform.
- Interested in databases, operating systems, computer networks, and software architecture.
- Focused on learning through implementation, testing, and debugging.

## Technical Stack

| Category | Technologies |
|---|---|
| Languages | ![Python](https://img.shields.io/badge/Python-0b2545?style=flat-square&logo=python&logoColor=ffd65a) ![C](https://img.shields.io/badge/C-0b2545?style=flat-square&logo=c&logoColor=ffd65a) ![C++](https://img.shields.io/badge/C%2B%2B-0b2545?style=flat-square&logo=cplusplus&logoColor=ffd65a) |
| Backend | ![FastAPI](https://img.shields.io/badge/FastAPI-0b2545?style=flat-square&logo=fastapi&logoColor=ffd65a) ![REST APIs](https://img.shields.io/badge/REST_APIs-0b2545?style=flat-square) ![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy-0b2545?style=flat-square&logo=sqlalchemy&logoColor=ffd65a) |
| Databases | ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-0b2545?style=flat-square&logo=postgresql&logoColor=ffd65a) ![Redis](https://img.shields.io/badge/Redis-0b2545?style=flat-square&logo=redis&logoColor=ffd65a) |
| Systems | ![Linux](https://img.shields.io/badge/Linux-0b2545?style=flat-square&logo=linux&logoColor=ffd65a) ![Bash](https://img.shields.io/badge/Bash-0b2545?style=flat-square&logo=gnubash&logoColor=ffd65a) ![Operating Systems](https://img.shields.io/badge/Operating_Systems-0b2545?style=flat-square) ![Networking](https://img.shields.io/badge/Networking-0b2545?style=flat-square) |
| Tools | ![Git](https://img.shields.io/badge/Git-0b2545?style=flat-square&logo=git&logoColor=ffd65a) ![GitHub](https://img.shields.io/badge/GitHub-0b2545?style=flat-square&logo=github&logoColor=ffd65a) ![VS Code](https://img.shields.io/badge/VS_Code-0b2545?style=flat-square) |

**Currently exploring:** RabbitMQ, Docker, asynchronous processing, and distributed systems.

## Selected Project

### [Taskflow](https://github.com/DHIRAJ-6-8-7/Backend-and-Distributed-system)

A backend engineering project focused on building a task-processing platform and exploring the foundations of distributed systems.

```mermaid
flowchart LR
    C([Client]) --> A[FastAPI]
    A -- "check cache" --> R[(Redis)]
    A -- "on cache miss or Redis outage" --> D[(PostgreSQL)]
    A -. planned .-> Q[[Message queue]]
    Q -.-> W[Background workers]

    classDef planned stroke-dasharray: 5 5
    class Q,W planned
```

<sub>Architecture overview. Dashed elements are planned.</sub>

**Implemented**

- [x] REST API development with FastAPI
- [x] PostgreSQL integration
- [x] SQLAlchemy ORM and Alembic migrations
- [x] Automated API testing with pytest
- [x] Redis caching and cache invalidation
- [x] Graceful handling of Redis unavailability

**Planned**

- [ ] Asynchronous task processing
- [ ] Message queues and background workers
- [ ] Containerization and load balancing
- [ ] Monitoring and observability

## Current Learning

- Backend architecture and API design
- Database transactions, indexing, and performance
- Linux internals and systems programming
- Message-driven architectures
- Reliability and distributed-system design

## Contact

- GitHub: [DHIRAJ-6-8-7](https://github.com/DHIRAJ-6-8-7)

---

<p align="center"><em>Learning by building and understanding systems from the ground up.</em></p>
