import { GradientShadermaterial } from "./c3dApi";
import mgImg from "./美国.svg"
import zgImg  from "./中国.svg"

const redSatellite = 'data:image/svg+xml;charset=utf-8;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MS41NTcgNDIuMTciIHN0eWxlPSJ0cmFuc2Zvcm06c2NhbGUoMSwxKTsiIHdpZHRoPSIzMCIgaGVpZ2h0PSIzMCI+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMzOS4xMjgsNi41NjQsMzM2LjQ0MSw5LjI1bDIuMzgsMi4zOGEuMzI3LjMyNywwLDAsMCwuNDYzLDBsMi40NTUtMi40NTVaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiNmZjMzMDA7Ii8+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMzNi4wODcsMjQuOTMxbDMuNDcxLTMuNDcxYS4zMjQuMzI0LDAsMCwwLDAtLjQ1bC0xLjI3Ni0xLjI3Ni0zLjkyLDMuOTIyLDEuMjc2LDEuMjc1YS4zMTcuMzE3LDAsMCwwLC40NDksMCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojZmYzMzAwOyIvPgo8cmVjdCBjbGFzcz0iY2xzXzEiIHg9IjMzNy4yNjYiIHk9IjAuOTEyIiB3aWR0aD0iMy43OTkiIGhlaWdodD0iMy42OTMiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yMDkuMTQ2IDI0OS4wNjcpIHJvdGF0ZSgtNDUuMDEpIiBzdHlsZT0iZmlsbDojZmYzMzAwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMTYuNiwxLjMxM2wyLjg2MS0yLjg4TDMxMy4xMjktMi45YTIuMzUxLDIuMzUxLDAsMCwxLS4yNjEuNDgxWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojZmYzMzAwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMzguNTUsNS45ODVsLTIuNjEyLTIuNjEtMi40NTUsMi40NTRhLjMyOS4zMjksMCwwLDAsMCwuNDYzbDIuMzgsMi4zOFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6I2ZmMzMwMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzQyLjM5MywyLjE0MmwyLjY4Ni0yLjY4Ni0yLjM4LTIuMzhhLjMyNi4zMjYsMCwwLDAtLjQ2MiwwTDMzOS43ODItLjQ2OVoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6I2ZmMzMwMDsiLz4KPHJlY3QgY2xhc3M9ImNsc18xIiB4PSIzNDAuNDU1IiB5PSI0LjEwMSIgd2lkdGg9IjMuNzk5IiBoZWlnaHQ9IjMuNjkzIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMjEwLjQ2NyAyNTIuMjU4KSByb3RhdGUoLTQ1LjAxKSIgc3R5bGU9ImZpbGw6I2ZmMzMwMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzEyLjQzNC0zLjRhLjQ0OC40NDgsMCwwLDEsLjAwNi0uMDYyLjUwOS41MDksMCwwLDEsLjAxOS0uMDU5LDEuNTg5LDEuNTg5LDAsMCwwLC4wMjQtLjI1OSwxLjU1NSwxLjU1NSwwLDAsMC0xLjU1Mi0xLjU1MiwxLjU1NSwxLjU1NSwwLDAsMC0xLjU1MywxLjU1MiwxLjU1NSwxLjU1NSwwLDAsMCwxLjU1MywxLjU1MywxLjU1NiwxLjU1NiwwLDAsMCwxLjUtMS4xNzMiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6I2ZmMzMwMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzQyLjk3MSwyLjcybDIuNjExLDIuNjEyLDIuNDU2LTIuNDU2YS4zMjguMzI4LDAsMCwwLDAtLjQ2MmwtMi4zOC0yLjM4WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojZmYzMzAwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMjAuNzg1LDI0LjJsMi42ODYtMi42ODYtMi4zOC0yLjM4YS4zMjYuMzI2LDAsMCwwLS40NjIsMGwtMi40NTYsMi40NTZaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiNmZjMzMDA7Ii8+CjxyZWN0IGNsYXNzPSJjbHNfMSIgeD0iMzE4Ljg0NyIgeT0iMjYuMTU1IiB3aWR0aD0iMy43OTkiIGhlaWdodD0iMy42OTIiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yMzIuNDMxIDI0My4zOTUpIHJvdGF0ZSgtNDUpIiBzdHlsZT0iZmlsbDojZmYzMzAwOyIvPgo8cmVjdCBjbGFzcz0iY2xzXzEiIHg9IjMxNS42NTgiIHk9IjIyLjk2NSIgd2lkdGg9IjMuNzk5IiBoZWlnaHQ9IjMuNjkyIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMjMxLjExIDI0MC4yMDUpIHJvdGF0ZSgtNDUpIiBzdHlsZT0iZmlsbDojZmYzMzAwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMjEuMzYzLDI0Ljc3M2wyLjYxMSwyLjYxMiwyLjQ1NS0yLjQ1NmEuMzI2LjMyNiwwLDAsMCwwLS40NjJsLTIuMzgtMi4zOFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6I2ZmMzMwMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzI3LjQ3Mi04LjM0N2EuMDYuMDYsMCwwLDAtLjA0NS0uMDQyLjA1Mi4wNTIsMCwwLDAtLjA1NS4wMTZMMzA2LjU5NCwxMi41NDRhLjA1My4wNTMsMCwwLDAtLjAxOC4wNGwwLC4wMTVhLjA1OC4wNTgsMCwwLDAsLjA0Mi4wNDUsMTYuNjQ0LDE2LjY0NCwwLDAsMCwxNi43NTItNC4xMzIsMTYuNjMxLDE2LjYzMSwwLDAsMCw0LjEtMTYuODU5IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiNmZjMzMDA7Ii8+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMzMi45MTgsMjMuOTQzbC41NzYtLjU3Nyw0LjUtNC41LjU3Ny0uNTc2YTEuMzM3LDEuMzM3LDAsMCwwLDAtMS44ODZsLTYuNDkxLTYuNDkxLTYuNTU4LDYuNTU4YS40MDkuNDA5LDAsMSwxLS41NzktLjU3OUwzMzEuNSw5LjMzNmwtLjcyNC0uNzI1YTEuMzM0LDEuMzM0LDAsMCwwLTEuODg1LDBsLTQuOTU5LDQuOTZoMGwtLjY5Mi42OTNhMS4zMzQsMS4zMzQsMCwwLDAsMCwxLjg4NWw3Ljc5NCw3Ljc5NGExLjMzNCwxLjMzNCwwLDAsMCwxLjg4NSwwIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiNmZjMzMDA7Ii8+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMyNS41NTcsNy4yNGExNy43LDE3LjcsMCwwLDEtMS42MDYsMS44NSwxNy41MDcsMTcuNTA3LDAsMCwxLTIuMTE4LDEuOGwxLjgwOSwxLjgwOCwzLjY4OS0zLjY4OFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6I2ZmMzMwMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzE2Ljk0MiwyOC4wMzhsLTIuNjEyLTIuNjExLTIuNDU1LDIuNDU1YS4zMjkuMzI5LDAsMCwwLDAsLjQ2M2wyLjM4LDIuMzhaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiNmZjMzMDA7Ii8+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMxMi4yODktMS44NDFhMi4zMjMsMi4zMjMsMCwwLDEtLjQ4Ni4yNjNsMS4zMjIsNi4zODcsMi45LTIuOTE1WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojZmYzMzAwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMTcuNTIsMjguNjE3LDMxNC44MzMsMzEuM2wyLjM4LDIuMzhhLjMyNy4zMjcsMCwwLDAsLjQ2MywwbDIuNDU1LTIuNDU1WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojZmYzMzAwOyIvPgo8cmVjdCBjbGFzcz0iY2xzXzEiIHg9IjMzMy43MjgiIHk9IjkuNDU3IiB3aWR0aD0iMi4xODYiIGhlaWdodD0iMS42MzYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yMTUuNzc2IDI0OC4xNTQpIHJvdGF0ZSgtNDUpIiBzdHlsZT0iZmlsbDojZmYzMzAwOyIvPgo8cmVjdCBjbGFzcz0iY2xzXzEiIHg9IjMyMy45NzYiIHk9IjE5LjY0OCIgd2lkdGg9IjIuMjIyIiBoZWlnaHQ9IjEuNjM1IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMjI1LjgzMiAyNDQuMjU2KSByb3RhdGUoLTQ1KSIgc3R5bGU9ImZpbGw6I2ZmMzMwMDsiLz4KPC9zdmc+';
const blueSatellite = 'data:image/svg+xml;charset=utf-8;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MS41NTcgNDIuMTciIHN0eWxlPSJ0cmFuc2Zvcm06c2NhbGUoMSwxKTsiIHdpZHRoPSIzMCIgaGVpZ2h0PSIzMCI+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMzOS4xMjgsNi41NjQsMzM2LjQ0MSw5LjI1bDIuMzgsMi4zOGEuMzI3LjMyNywwLDAsMCwuNDYzLDBsMi40NTUtMi40NTVaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiMwMDcwYzA7Ii8+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMzNi4wODcsMjQuOTMxbDMuNDcxLTMuNDcxYS4zMjQuMzI0LDAsMCwwLDAtLjQ1bC0xLjI3Ni0xLjI3Ni0zLjkyLDMuOTIyLDEuMjc2LDEuMjc1YS4zMTcuMzE3LDAsMCwwLC40NDksMCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojMDA3MGMwOyIvPgo8cmVjdCBjbGFzcz0iY2xzXzEiIHg9IjMzNy4yNjYiIHk9IjAuOTEyIiB3aWR0aD0iMy43OTkiIGhlaWdodD0iMy42OTMiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yMDkuMTQ2IDI0OS4wNjcpIHJvdGF0ZSgtNDUuMDEpIiBzdHlsZT0iZmlsbDojMDA3MGMwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMTYuNiwxLjMxM2wyLjg2MS0yLjg4TDMxMy4xMjktMi45YTIuMzUxLDIuMzUxLDAsMCwxLS4yNjEuNDgxWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojMDA3MGMwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMzguNTUsNS45ODVsLTIuNjEyLTIuNjEtMi40NTUsMi40NTRhLjMyOS4zMjksMCwwLDAsMCwuNDYzbDIuMzgsMi4zOFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6IzAwNzBjMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzQyLjM5MywyLjE0MmwyLjY4Ni0yLjY4Ni0yLjM4LTIuMzhhLjMyNi4zMjYsMCwwLDAtLjQ2MiwwTDMzOS43ODItLjQ2OVoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6IzAwNzBjMDsiLz4KPHJlY3QgY2xhc3M9ImNsc18xIiB4PSIzNDAuNDU1IiB5PSI0LjEwMSIgd2lkdGg9IjMuNzk5IiBoZWlnaHQ9IjMuNjkzIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMjEwLjQ2NyAyNTIuMjU4KSByb3RhdGUoLTQ1LjAxKSIgc3R5bGU9ImZpbGw6IzAwNzBjMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzEyLjQzNC0zLjRhLjQ0OC40NDgsMCwwLDEsLjAwNi0uMDYyLjUwOS41MDksMCwwLDEsLjAxOS0uMDU5LDEuNTg5LDEuNTg5LDAsMCwwLC4wMjQtLjI1OSwxLjU1NSwxLjU1NSwwLDAsMC0xLjU1Mi0xLjU1MiwxLjU1NSwxLjU1NSwwLDAsMC0xLjU1MywxLjU1MiwxLjU1NSwxLjU1NSwwLDAsMCwxLjU1MywxLjU1MywxLjU1NiwxLjU1NiwwLDAsMCwxLjUtMS4xNzMiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6IzAwNzBjMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzQyLjk3MSwyLjcybDIuNjExLDIuNjEyLDIuNDU2LTIuNDU2YS4zMjguMzI4LDAsMCwwLDAtLjQ2MmwtMi4zOC0yLjM4WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojMDA3MGMwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMjAuNzg1LDI0LjJsMi42ODYtMi42ODYtMi4zOC0yLjM4YS4zMjYuMzI2LDAsMCwwLS40NjIsMGwtMi40NTYsMi40NTZaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiMwMDcwYzA7Ii8+CjxyZWN0IGNsYXNzPSJjbHNfMSIgeD0iMzE4Ljg0NyIgeT0iMjYuMTU1IiB3aWR0aD0iMy43OTkiIGhlaWdodD0iMy42OTIiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yMzIuNDMxIDI0My4zOTUpIHJvdGF0ZSgtNDUpIiBzdHlsZT0iZmlsbDojMDA3MGMwOyIvPgo8cmVjdCBjbGFzcz0iY2xzXzEiIHg9IjMxNS42NTgiIHk9IjIyLjk2NSIgd2lkdGg9IjMuNzk5IiBoZWlnaHQ9IjMuNjkyIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMjMxLjExIDI0MC4yMDUpIHJvdGF0ZSgtNDUpIiBzdHlsZT0iZmlsbDojMDA3MGMwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMjEuMzYzLDI0Ljc3M2wyLjYxMSwyLjYxMiwyLjQ1NS0yLjQ1NmEuMzI2LjMyNiwwLDAsMCwwLS40NjJsLTIuMzgtMi4zOFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6IzAwNzBjMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzI3LjQ3Mi04LjM0N2EuMDYuMDYsMCwwLDAtLjA0NS0uMDQyLjA1Mi4wNTIsMCwwLDAtLjA1NS4wMTZMMzA2LjU5NCwxMi41NDRhLjA1My4wNTMsMCwwLDAtLjAxOC4wNGwwLC4wMTVhLjA1OC4wNTgsMCwwLDAsLjA0Mi4wNDUsMTYuNjQ0LDE2LjY0NCwwLDAsMCwxNi43NTItNC4xMzIsMTYuNjMxLDE2LjYzMSwwLDAsMCw0LjEtMTYuODU5IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiMwMDcwYzA7Ii8+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMzMi45MTgsMjMuOTQzbC41NzYtLjU3Nyw0LjUtNC41LjU3Ny0uNTc2YTEuMzM3LDEuMzM3LDAsMCwwLDAtMS44ODZsLTYuNDkxLTYuNDkxLTYuNTU4LDYuNTU4YS40MDkuNDA5LDAsMSwxLS41NzktLjU3OUwzMzEuNSw5LjMzNmwtLjcyNC0uNzI1YTEuMzM0LDEuMzM0LDAsMCwwLTEuODg1LDBsLTQuOTU5LDQuOTZoMGwtLjY5Mi42OTNhMS4zMzQsMS4zMzQsMCwwLDAsMCwxLjg4NWw3Ljc5NCw3Ljc5NGExLjMzNCwxLjMzNCwwLDAsMCwxLjg4NSwwIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiMwMDcwYzA7Ii8+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMyNS41NTcsNy4yNGExNy43LDE3LjcsMCwwLDEtMS42MDYsMS44NSwxNy41MDcsMTcuNTA3LDAsMCwxLTIuMTE4LDEuOGwxLjgwOSwxLjgwOCwzLjY4OS0zLjY4OFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6IzAwNzBjMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzE2Ljk0MiwyOC4wMzhsLTIuNjEyLTIuNjExLTIuNDU1LDIuNDU1YS4zMjkuMzI5LDAsMCwwLDAsLjQ2M2wyLjM4LDIuMzhaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiMwMDcwYzA7Ii8+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMxMi4yODktMS44NDFhMi4zMjMsMi4zMjMsMCwwLDEtLjQ4Ni4yNjNsMS4zMjIsNi4zODcsMi45LTIuOTE1WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojMDA3MGMwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMTcuNTIsMjguNjE3LDMxNC44MzMsMzEuM2wyLjM4LDIuMzhhLjMyNy4zMjcsMCwwLDAsLjQ2MywwbDIuNDU1LTIuNDU1WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojMDA3MGMwOyIvPgo8cmVjdCBjbGFzcz0iY2xzXzEiIHg9IjMzMy43MjgiIHk9IjkuNDU3IiB3aWR0aD0iMi4xODYiIGhlaWdodD0iMS42MzYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yMTUuNzc2IDI0OC4xNTQpIHJvdGF0ZSgtNDUpIiBzdHlsZT0iZmlsbDojMDA3MGMwOyIvPgo8cmVjdCBjbGFzcz0iY2xzXzEiIHg9IjMyMy45NzYiIHk9IjE5LjY0OCIgd2lkdGg9IjIuMjIyIiBoZWlnaHQ9IjEuNjM1IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMjI1LjgzMiAyNDQuMjU2KSByb3RhdGUoLTQ1KSIgc3R5bGU9ImZpbGw6IzAwNzBjMDsiLz4KPC9zdmc+';
const primitiveMap = new Map();
const primitiveLineMap = new Map();
const primitiveScanMap = new Map();
const primitiveImgMap = new Map();
let pointCollectionMap = undefined,
labelCollectionMap = undefined,
labelsList = [],
billboardCollectionMap = undefined,
primitiveCollectionMap = undefined,
isStopAnimation = false;

/**
 * 点
 */
class Point {
  constructor(options) {
    this.options = Object.assign({}, options);
    this.id = this.options.id;
    this.collection = undefined;
    this.primitive = undefined; // 点
    this.billboard = undefined; // 广告牌
    this.label = undefined;
    //
    this.positions = options["positions"];
    this.speed = options["speed"] || 600;
    // 时间
    this.timer = undefined;
    this.startTime = options["startTime"]; // 卫星运动开始时间
    this.initTimer();
    // 计算子
    this.children = [];
    // 记录下全局变量
    this._trackLineVisible = false;
    this._scanConeVisible = false;
    this._imgVisible = false;
  }

  addTo({ isNebula, pointCollection, labelCollection, billboardCollection, primitiveCollection }) {
    if (isNebula) {
      this.primitive = pointCollection.add({
        id: this.id,
        show: true,
        position: this.options["position"],
        color: this.options["color"] || Cesium.Color.BLUE,
        outlineColor: this.options["outlineColor"] || Cesium.Color.WHITE,
        outlineWidth: this.options["outlineWidth"] || 2,
        scaleByDistance: new Cesium.NearFarScalar(19014488, 1, 62624631, 0.2)
      });  
    } else {
      this.primitive = pointCollection.add({
        id: this.id,
        show: true,
        position: this.options["position"],
        width: 19.2,
        height: 19.2,
        scale: 1.0,
        image: this.options["camp"] == 'red'
          ? redSatellite
          : blueSatellite,
        verticalOrigin: Cesium.VerticalOrigin.CENTER
      });
    }
    // pointCollectionMap = pointCollection;
    this.label = labelCollection.add({
      id: this.id,
      position: this.options["position"],
      text: this.options["text"],
      font: "10px sans-serif", 
      showBackground: true,
      backgroundColor: this.options["camp"] == 'red' ? Cesium.Color.fromCssColorString("#FFF2CC") : Cesium.Color.fromCssColorString("#DAE3F3"),
      backgroundPadding: new Cesium.Cartesian2(4, 3),
      fillColor: this.options["camp"] == 'red' ? Cesium.Color.fromCssColorString("#FF3300") : Cesium.Color.fromCssColorString("#2527D3"),
      style: Cesium.LabelStyle.FILL,
      horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
      verticalOrigin: Cesium.VerticalOrigin.CENTER,
      outlineWidth: 2,
      // outlineColor: Cesium.Color.fromCssColorString("#FFFFFF"),
      // style: Cesium.LabelStyle.FILL_AND_OUTLINE,
      verticalOrigin: Cesium.VerticalOrigin.CENTER,
      pixelOffset: new Cesium.Cartesian2(0, 24)
    });
    // labelCollectionMap = labelCollection;
    labelsList.push(this.label);
    primitiveMap.set(this.id, {primitive: this.primitive, label: this.label});

    // 文字
    let pImage = new PointImage({
      id: this.id + "_img",
      position: this.options["position"],
      text: this.options["text"],
      textFillColor: this.options["textFillColor"],
      textStrokeColor: this.options["textStrokeColor"],
      fill: this.options["fill"],
      textOutlineColor: this.options["textOutlineColor"],
      textColor: this.options["textColor"],
      camp: this.options["camp"],
    });
    // console.log('billboardCollection:>>>', billboardCollection);
    // console.log('this.children:>>>', this.children);
    pImage.addTo(billboardCollection);
    this.children.push(pImage);
    if (this.options.trackLine) {
      let _positions = JSON.parse(JSON.stringify(this.positions));
      _positions = _positions.filter((_, index) => index % 10 === 0); // 数组长度减少十倍
      // 轨道线
      let line = new Line({
        id: this.id + "_line",
        positions: _positions,
        camp: this.options["camp"],
        color: this.options["color"],
      });
      // console.log('[this.options["camp"]]: >>>', this.options["camp"]);
      // console.log('[this.positions]:>>>', this.positions);
      // primitiveCollection._primitives = primitiveCollection._primitives.filter(v => "ready" in v);
      // console.log('[primitiveCollection]:>>>>', primitiveCollection);
      line.addTo(primitiveCollection);
      this.children.push(line);
    }
    if (this.options.scanCone) {
      // 扫描锥体
      let scanCone = new ScanCone({
        id: this.id + "_scan",
        position: this.options["position"],
        color: this.options["color"] || Cesium.Color.WHITE.whthAlpha(0.45),
        angle: this.options["angle"],
      });
      scanCone.addTo(primitiveCollection);
      // console.log('[scanCone]: >>>', scanCone);
      // console.log('[primitiveCollection]: >>>', primitiveCollection);
      this.children.push(scanCone);
    }
  }

  initTimer() {
    if (!this.positions) {
      return;
    }
    let _this = this;
    // let startTime = this.startTime;
    // let positions = this.positions;
    // let speed = this.speed;
    function fn() {
      if (isStopAnimation) {
        let cart3 = _this.getPosition(_this.positions, _this.startTime, _this.speed);
        if (cart3) {
          _this.position = cart3;
          _this.timer = requestAnimationFrame(fn);
        }
        
        cart3 = undefined;
        // _this.position = undefined;
        _this.timer = undefined;
      }
    }
    requestAnimationFrame(fn);
  }
  /**
   * @author liuy
   * @description 关闭动画帧
   */
  cancelAnimation() {
    cancelAnimationFrame(this.timer);
  }

  getPosition(positions, startTime, speed) {
    //实时处理，类似requestAnimationFrame
    let result = undefined;
    // 动画处理逻辑，根据业务需要进行拓展
    let currentTime = Cesium.JulianDate.now();
    let elapsedTime = Cesium.JulianDate.secondsDifference(
      currentTime,
      startTime
    );
    if (elapsedTime >= speed) {
      result = positions[positions.length - 1];
    } else {
      let sliceIndex = parseInt(
        Math.ceil((elapsedTime.toFixed(2) / speed) * positions.length) - 1
      );
      result = positions[sliceIndex];
    }
    currentTime = undefined;
    elapsedTime = undefined;
    return result;
  }
  /**
   * 更新位置
   */
  updatePosition(cart3) {
    for (let i = 0; i < this.children.length; i++) {
      this.children[i].updatePosition(cart3);
    }
  }
  /**
   * 更新显隐
   */
  updateVisible(val) {
    if (!this.visible && val) return;
    for (let i = 0; i < this.children.length; i++) {
      if (this.children[i].id.includes("_line")) {
        if (val && !this._trackLineVisible) {
        } else {
          this.children[i].visible = val;
        }
      } else if (this.children[i].id.includes("_scan")) {
        if (val && !this._scanConeVisible) {
        } else {
          this.children[i].visible = val;
        }
      } else if (this.children[i].id.includes("_img")) {
        if (!val) {
          this.children[i].visible = val;
        }
      }
    }
  }

  get coordinates() {
    let p = this.position;
    let cartPosition = Cesium.Cartographic.fromCartesian(p);
    let lon = Cesium.Math.toDegrees(cartPosition.longitude);
    let lat = Cesium.Math.toDegrees(cartPosition.latitude);
    return [lon, lat, cartPosition.height];
  }

  get position() {
    return this.primitive.position;
  }

  set position(val) {
    if (this.primitive && val) {
      this.primitive.position = val;
      this.label.position = val;
      this.updatePosition(val);
    }
  }

  get visible() {
    return this.primitive.show;
  }

  set visible(val) {
    if (val !== this.primitive.show) {
      this.primitive.show = val;
      this.label.show = val;
      this.updateVisible(val);
    }
  }

  set lineVisible(val) {
    this._trackLineVisible = val;
    if (!this.visible && val) return;
    let c = this.children.find((c) => c.id.includes("_line"));
    if (c) {
      c.visible = val;
    }
  }

  set scanConeVisible(val) {
    this._scanConeVisible = val;
    if (!this.visible && val) return;
    let c = this.children.find((c) => c.id.includes("_scan"));
    if (c) {
      c.visible = val;
    }
  }

  set textVisible(val) {
    if (!this.visible && val) return;
    let c = this.children.find((c) => c.id.includes("_img"));
    if (c) {
      c.visible = val;
    }
  }
}
/**
 * 点图片
 */
class PointImage {
  constructor(options) {
    this.options = Object.assign({}, options);
    this.id = this.options.id;
    this.primitive = undefined;
  }

  addTo(collection) {
    this.primitive = collection.add({
      show: false,
      id: this.id,
      position: this.options["position"],
      scale: 1,
      height: 20,
      verticalOrigin: Cesium.VerticalOrigin.TOP,
      horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
      // eyeOffset: new Cesium.Cartesian3(18000, 0, 0),
      pixelOffset: new Cesium.Cartesian2(0.0, 14.0),
      pixelOffsetScaleByDistance: new Cesium.NearFarScalar(
        19014488,
        1,
        62624631,
        0.2
      ),
    });
    this.getImage().then((canvas) => {
      this.primitive.setImage(this.id + "_canvas", canvas);
      this.primitive.width = canvas.width;
    });
    // this.singleLabelVisible(this.id).then(()=>{

    // });

    for (const [key, value] of primitiveImgMap) {
      if(key == this.id) {
        value.primitive.show = true;
        primitiveImgMap.set(this.id, value);
      } else {
        value.primitive.show = false;
        primitiveImgMap.set(this.id, value);
      }
    }
    primitiveImgMap.set(this.id, { primitive: this.primitive });
  }

  getImage() {
    return new Promise((resolve, reject) => {
      let wid = 0;
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      ctx.font = 12 + "px Microsoft YaHei";
      const textWidth = ctx.measureText(this.options.text).width + wid;
      const width = textWidth + 10;

      canvas.width = width;
      canvas.height = 20;
      
      ctx.lineWidth = 2;
      
      ctx.shadowBlur = 2;
      ctx.shadowOffsetX = 1;
      ctx.shadowOffsetY = 1;
      if (this.options.camp == "red") {
        ctx.fillStyle = "#FFF2CC";
        ctx.strokeStyle = "#FFF2CC";
      } else {
        ctx.fillStyle = "#DAE3F3";
        ctx.strokeStyle = "#DAE3F3";
      }
      // ctx.fillRect(-20, 20, width, 20); // todo
      if (this.options.fill) {
        ctx.fillRect(2, 2, width - 4, 16, 4); // todo
        ctx.fill();
        ctx.stroke();
      }
      ctx.font = 12 + "px Microsoft YaHei";
      ctx.textAlign = "center";
      ctx.strokeStyle = "#FFF2CC";
      if (!this.options.fill)
        ctx.strokeText(this.options.text, width / 2 + wid, 14);
      ctx.fillStyle = this.options.camp == "red" ? "#FF3300" : "#2527D3";
      ctx.fillText(this.options.text, width / 2 + wid, 14);
      let img = new Image();
      if (this.options.camp === "red") {
        img.src = zgImg;
      } else {
        img.src = mgImg;
      }
      img.onload = function () {
        let imageCanvas = document.createElement("canvas");
        let imagectx = imageCanvas.getContext("2d");
        imagectx.drawImage(img, 0, 0, 80, 50);
        img = imageCanvas;
        ctx.drawImage(img, 0, 0, 80, 50);

        resolve(canvas);
      };
    });
  }

  updatePosition(cart3) {
    this.position = cart3;
  }

  get position() {
    return this.primitive.position;
  }

  set position(val) {
    if (this.primitive) {
      this.primitive.position = val;
    }
  }

  get visible() {
    return this.primitive.show;
  }

  set visible(val) {
    this.primitive.show = val;
  }
}
/**
 * 线
 */
class Line {
  constructor(options) {
    this.options = Object.assign({}, options);
    this.id = this.options.id;
    this.positions = options["positions"];
    this.primitive = undefined;
  }
  addTo(collection) {
    const primitive = new Cesium.Primitive({
      id: this.id,
      show: false,
      geometryInstances: new Cesium.GeometryInstance({
        geometry: new Cesium.PolylineGeometry({
          positions: this.positions,
          width: 0.2,
          vertexFormat: Cesium.PolylineMaterialAppearance.VERTEX_FORMAT,
        }),
      }),
      appearance: new Cesium.PolylineMaterialAppearance({
        material: Cesium.Material.fromType("Color", {
          color: this.options["color"],
        }),
      }),
    });
    this.primitive = collection.add(primitive);
    primitiveLineMap.set(this.id, { primitive: this.primitive });
  }

  updatePosition(cart3) {}

  get visible() {
    return this.primitive.show;
  }

  set visible(val) {
    this.primitive.show = val;
  }
}



window.satelliteConfig = {
  scanCone: {
    //color: "#00ff00",
    color: "#3287DB",
    opacity: 0.15,
  },
};


/**
 * 扫描锥体
 */
class ScanCone {
  constructor(options) {
    this.options = Object.assign({}, options);
    this.id = this.options.id;
    this.primitive = undefined;
    this.color = Cesium.Color.fromCssColorString(window.satelliteConfig.scanCone.color).withAlpha(window.satelliteConfig.scanCone.opacity);
    this.bottomRadius = 0;
    this.cart3null = new Cesium.Cartesian3();
    this.cart3PitchRoll = new Cesium.HeadingPitchRoll(Cesium.Math.toRadians(90), 0, 0);
    this.cart3000 = new Cesium.Cartesian3(0, 0, 0);
  }

  addTo(collection) {
    let position = this.options["position"];
    let coordinates = this.getCoordinates(position);
    let modelMatrix = this.getModelMatrix(position);

    let bottomRadius =
      coordinates[2] * Math.tan((this.options.angle / 180) * Math.PI);
    this.bottomRadius = bottomRadius;
    let instance = new Cesium.GeometryInstance({
      id: this.id,
      geometry: new Cesium.CylinderGeometry({
        length: coordinates[2],
        topRadius: 0,
        bottomRadius: bottomRadius,
      }),
      // modelMatrix: modelMatrix,
    });
    this.primitive = new Cesium.Primitive({
      show: false,
      geometryInstances: [instance],
      appearance: new Cesium.MaterialAppearance({
        // material: new GradientShadermaterial({
        //   color: this.color,
        // }),
        material: Cesium.Material.fromType("Color", {
          color: this.color,
        }),
      }),
      modelMatrix: modelMatrix,
    });
    let primitive = collection.add(this.primitive);
    primitiveScanMap.set(this.id, { primitive: primitive });
  }

  getModelMatrix(position) {
    let coordinates = this.getCoordinates(position);
    let midpoint = Cesium.Cartesian3.midpoint(
      Cesium.Cartesian3.fromDegrees(coordinates[0], coordinates[1], 0),
      position,
      this.cart3null
    );
    const mm = Cesium.Transforms.eastNorthUpToFixedFrame(midpoint);
    midpoint = undefined;
    const hprRotation = Cesium.Matrix3.fromHeadingPitchRoll(
      this.cart3PitchRoll
    );

    let hpr = Cesium.Matrix4.fromRotationTranslation(
      hprRotation,
      this.cart3000
    );

    Cesium.Matrix4.multiply(mm, hpr, mm);
    hpr = undefined;
    return mm;
  }

  getCoordinates(position) {
    let carto = Cesium.Cartographic.fromCartesian(position);
    let lon = Cesium.Math.toDegrees(carto.longitude);
    let lat = Cesium.Math.toDegrees(carto.latitude);
    return [lon, lat, carto.height];
  }

  updatePosition(cart3) {
    this.position = cart3;
  }

  // get position() {
  //   return this.primitive.position;
  // }

  set position(val) {
    if (this.primitive) {
      // 更新模型矩阵
      let modelMatrix = this.getModelMatrix(val);
      this.primitive.modelMatrix = modelMatrix;
    }
  }

  get visible() {
    return this.primitive.show;
  }

  set visible(val) {
    this.primitive.show = val;
  }
}

/**
 * 卫星管理器
 */
class SatelliteManager {
  constructor(isNebula) {
    this.viewer = QTC3DEngine.engine;
    // 点集合对象
    this.pointMap = {};
    this.point = {};
    // 点集合
    if(isNebula) {
      this.pointCollection = this.viewer.scene.primitives.add(
        new Cesium.PointPrimitiveCollection()
      );  
    } else {
      this.pointCollection = new Cesium.BillboardCollection();
      this.pointCollection.groupName = "satellitePrimitive";
      this.viewer.scene.primitives.add(
        this.pointCollection
      );
    }
    // 文字Label集合
    this.labelCollection = new Cesium.LabelCollection();
    this.labelCollection.groupName = "satellitePrimitive";
    this.viewer.scene.primitives.add(
      this.labelCollection
    );
    this.startTime = Cesium.JulianDate.now(); // 卫星运动开始时间
    // 标牌集合
    this.billboardCollection = new Cesium.BillboardCollection();
    this.billboardCollection.groupName = "satellitePrimitive";
    this.viewer.scene.primitives.add(
      this.billboardCollection
    );
    // 普通集合
    this.primitiveCollection = QTC3DEngine.engine.scene.primitives;
    // this.viewer.scene.primitives.add(
    //   new Cesium.PrimitiveCollection()
    // );
    this.initEvent();
  }

  initEvent() {
    map.on("click", (e) => {
      //点击卫星点显示模型
      //取消注记显示
      Object.values(this.pointMap).forEach(v => {v.textVisible=false})
      let params = mapSDK._saveGLParameters();
      const pick = QTC3DEngine.engine.scene.pick(e.point);
      if (pick?.primitive?.id) {
        let p = this.pointMap[pick?.primitive?.id];
        if (p) {
          p.textVisible = true;
        }
      } else {
        for (let id in this.pointMap) {
          this.pointMap[id].textVisible = false;
        }
      }
      mapSDK._restoreGLParameters(params);
    });
  }

  /**
   * 返回所有卫星
   */
  getPoints(){
    return this.pointMap;
  }
  /**
   * 添加卫星点
   */
  addPoint(opts) {
   
    if (this.pointMap[opts.id] || !opts["position"]) {
      return;
    }
    let point = new Point(opts);
    isStopAnimation = true; // 动画开关开启
    // console.log('point:>>>', point);
    // console.log('opts:>>>', opts);
    // console.log('this.pointCollection:>>>', this.pointCollection);
    // console.log('this.billboardCollection:>>>', this.billboardCollection);
    // console.log('this.primitiveCollection:>>>', this.primitiveCollection);
    point.addTo({
      isNebula: opts.isNebula,
      pointCollection: this.pointCollection,
      labelCollection: this.labelCollection,
      billboardCollection: this.billboardCollection,
      primitiveCollection: this.primitiveCollection,
    });
    this.pointMap[opts.id] = point;
    // console.log('ManagerPointer:>>>>>>>>>>>>>', this.pointMap);
    point = undefined;
  }
  /**
   * @author liuy
   * @description Manager 类下面的循环关闭动画(刘扬)
   */
  cancelAnimation() {
    // this.point.cancelAnimation();
    // for(const [key, value] of this.pointMap){
    //   value.cancelAnimation();
    // }
    for(const key in this.pointMap) {
      // console.log('给我停！！！')
      this.pointMap[key].cancelAnimation();
    };
  }
  /**
   * @author liuy
   * @description 显隐单个卫星Label
   * @param {string | number} labelId 
   */
  singleLabelVisible (labelId) {
    return new Promise((resolve, reject) => {
      labelsList.forEach((v, i) => {
        if(labelId == v.id && v.show) {
          v.show = false;
        } else {
          v.show = true;
        }
      })
      resolve();
    })
  }
  /**
   * @author liuy
   * @description: 模糊匹配并过滤掉带有 "satellite" id的广告牌数据
   * @param {*} array 
   */
  filterSateliiteBillboard (array) {
    array.forEach((b, bi) => {
      if(b && b.id && typeof b.id == 'string') {
        if (b.id.indexOf('satellite') >= 0) {
          array.splice(bi, 1);
        } 
      }
    });
    return array;
  }

  removeById(id) {
    isStopAnimation = false; // 动画开关关闭
    // this.pointMap[id].removeFrom(
    //   this.pointCollection,
    //   this.billboardCollection
    // );
    // if (primitiveMap.has(id)) {
      cancelAnimationFrame(this.timer);
      this.pointCollection.removeAll();
      this.billboardCollection.removeAll();
      this.labelCollection.removeAll();
      const { primitive, billboard, label } = primitiveMap.get(id);
      this.pointCollection.remove(primitive);
      this.billboardCollection.remove(billboard);
      this.labelCollection.remove(label);
      this.labelCollection._spareBillboards.forEach((billboard, bi) => {
        if (billboard && billboard.id.indexOf('satellite') >= 0) {
          this.labelCollection._spareBillboards.splice(bi, 1);
        }
      });
    //   // this.labelCollection.removeAll();
    //   // this.labelCollection._spareBillboards.length = 0;
    //   // console.log('[this.pointMap[id]].children: >>>', this.pointMap[id].children);
      // this.pointMap[id] && this.pointMap[id].children.forEach(v => { v.primitive.destroy && v.primitive.destroy()});
      if(this.pointMap[id]) this.pointMap[id].children = [];
      this.primitiveCollection.remove(primitive);
      this.primitiveCollection.remove(billboard);
      this.primitiveCollection.remove(label);
    //   // this.viewer.scene.primitives.remove(this.pointCollection);
    //   // this.viewer.scene.primitives.remove(this.billboardCollection);
    //   // this.viewer.scene.primitives.remove(this.labelCollection);
    //   // this.viewer.scene.primitives.remove(this.primitiveCollection);
    //   // this.viewer.scene.requestRender();
      let _primitives = this.primitiveCollection._primitives;
      _primitives.forEach((v, i) => {
        if (v._instanceIds) {
          if (v._instanceIds[0] == id || v._instanceIds[0] == id + '_line' || v._instanceIds[0] == id + '_scan' || v._instanceIds[0] == id + '_img' || primitiveScanMap.has(v._instanceIds[0]) || primitiveImgMap.has(v._instanceIds[0]) || primitiveLineMap.has(v._instanceIds[0]) || v._instanceIds[0] == undefined) {
            v.destroy();
            _primitives.splice(i, 1);
          } 
        }
      });
      _primitives.forEach((v, i) => { // v 为单个图元对象
        if(v && v.remove) {
          v.remove(primitive);
          v.remove(billboard);
          v.remove(label);
        }
        if(v && v._billboards) {
          v._billboards = this.filterSateliiteBillboard(v._billboards);
          v._billboardsToUpdateIndex = 0;
        }
        if(v && v._spareBillboards) {
          v._spareBillboards = this.filterSateliiteBillboard(v._spareBillboards);
          v._billboardsToUpdateIndex = 0;
        }
        if(v && v._billboardsToUpdate) {
          v._billboardsToUpdate = this.filterSateliiteBillboard(v._billboardsToUpdate);
        }
      });
      if(!this.billboardCollection._billboards.length){
        this.pointMap = {};
        this.viewer.scene.requestRender();
      }
      _primitives.forEach((v, i) => { // 批量删除卫星图元
        if ((v && v._labels && !v._labels.length || v && v._billboardsToUpdate && !v._billboardsToUpdate.length) && v.groupName == 'satellitePrimitive') {
          _primitives.splice(i, 1);
        }
      });
      this.primitiveCollection._primitives = _primitives;
      // this.primitiveCollection.removeAll(); // 注意！！：我在这里实在找不到具体单个实例，只能全部删除了
      primitiveMap.delete(id);
      primitiveScanMap.delete(id);
      primitiveLineMap.delete(id);
      primitiveImgMap.delete(id);
      return true;
    // }
  }

  // 单个显示隐藏卫星 （刘扬）
  setVisibleById(id, visible) {
    let p = this.pointMap[id];
    if (p) {
      p.visible = visible;
      // p.label.show = false;
    }
  }
  /**
   * @author liuy
   * @description 显示隐藏全部 Label (刘扬)
   * @param {boolean} visible 
   */
  setVisibleLabels(visible){
    if (this.labelCollection) {
      this.labelCollection.show = visible;
    }
  }

  set trackLineVisible(val) {
    for (let id in this.pointMap) {
      this.pointMap[id].lineVisible = val;
    }
  }

  set scanConeVisible(val) {
    for (let id in this.pointMap) {
      this.pointMap[id].scanConeVisible = val;
    }
  }
}

export { SatelliteManager };
