import Orbit6 from "./orbit_6.js";
import { uuid } from "./qtSst.js";
//import satelliteJson from "./getTsjson.json";
import Heatmap from "./heatmap.js";
import FlashLayer from "./FlashLayer.js";
import { MarkerAndLine } from "./MarkLine.js";
import { SatelliteManager } from "./SatelliteManager.js";
import * as c3dApi from "./c3dApi.js";


const redSatellite = 'data:image/svg+xml;charset=utf-8;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MS41NTcgNDIuMTciIHN0eWxlPSJ0cmFuc2Zvcm06c2NhbGUoMSwxKTsiIHdpZHRoPSIzMCIgaGVpZ2h0PSIzMCI+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMzOS4xMjgsNi41NjQsMzM2LjQ0MSw5LjI1bDIuMzgsMi4zOGEuMzI3LjMyNywwLDAsMCwuNDYzLDBsMi40NTUtMi40NTVaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiNmZjMzMDA7Ii8+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMzNi4wODcsMjQuOTMxbDMuNDcxLTMuNDcxYS4zMjQuMzI0LDAsMCwwLDAtLjQ1bC0xLjI3Ni0xLjI3Ni0zLjkyLDMuOTIyLDEuMjc2LDEuMjc1YS4zMTcuMzE3LDAsMCwwLC40NDksMCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojZmYzMzAwOyIvPgo8cmVjdCBjbGFzcz0iY2xzXzEiIHg9IjMzNy4yNjYiIHk9IjAuOTEyIiB3aWR0aD0iMy43OTkiIGhlaWdodD0iMy42OTMiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yMDkuMTQ2IDI0OS4wNjcpIHJvdGF0ZSgtNDUuMDEpIiBzdHlsZT0iZmlsbDojZmYzMzAwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMTYuNiwxLjMxM2wyLjg2MS0yLjg4TDMxMy4xMjktMi45YTIuMzUxLDIuMzUxLDAsMCwxLS4yNjEuNDgxWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojZmYzMzAwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMzguNTUsNS45ODVsLTIuNjEyLTIuNjEtMi40NTUsMi40NTRhLjMyOS4zMjksMCwwLDAsMCwuNDYzbDIuMzgsMi4zOFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6I2ZmMzMwMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzQyLjM5MywyLjE0MmwyLjY4Ni0yLjY4Ni0yLjM4LTIuMzhhLjMyNi4zMjYsMCwwLDAtLjQ2MiwwTDMzOS43ODItLjQ2OVoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6I2ZmMzMwMDsiLz4KPHJlY3QgY2xhc3M9ImNsc18xIiB4PSIzNDAuNDU1IiB5PSI0LjEwMSIgd2lkdGg9IjMuNzk5IiBoZWlnaHQ9IjMuNjkzIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMjEwLjQ2NyAyNTIuMjU4KSByb3RhdGUoLTQ1LjAxKSIgc3R5bGU9ImZpbGw6I2ZmMzMwMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzEyLjQzNC0zLjRhLjQ0OC40NDgsMCwwLDEsLjAwNi0uMDYyLjUwOS41MDksMCwwLDEsLjAxOS0uMDU5LDEuNTg5LDEuNTg5LDAsMCwwLC4wMjQtLjI1OSwxLjU1NSwxLjU1NSwwLDAsMC0xLjU1Mi0xLjU1MiwxLjU1NSwxLjU1NSwwLDAsMC0xLjU1MywxLjU1MiwxLjU1NSwxLjU1NSwwLDAsMCwxLjU1MywxLjU1MywxLjU1NiwxLjU1NiwwLDAsMCwxLjUtMS4xNzMiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6I2ZmMzMwMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzQyLjk3MSwyLjcybDIuNjExLDIuNjEyLDIuNDU2LTIuNDU2YS4zMjguMzI4LDAsMCwwLDAtLjQ2MmwtMi4zOC0yLjM4WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojZmYzMzAwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMjAuNzg1LDI0LjJsMi42ODYtMi42ODYtMi4zOC0yLjM4YS4zMjYuMzI2LDAsMCwwLS40NjIsMGwtMi40NTYsMi40NTZaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiNmZjMzMDA7Ii8+CjxyZWN0IGNsYXNzPSJjbHNfMSIgeD0iMzE4Ljg0NyIgeT0iMjYuMTU1IiB3aWR0aD0iMy43OTkiIGhlaWdodD0iMy42OTIiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yMzIuNDMxIDI0My4zOTUpIHJvdGF0ZSgtNDUpIiBzdHlsZT0iZmlsbDojZmYzMzAwOyIvPgo8cmVjdCBjbGFzcz0iY2xzXzEiIHg9IjMxNS42NTgiIHk9IjIyLjk2NSIgd2lkdGg9IjMuNzk5IiBoZWlnaHQ9IjMuNjkyIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMjMxLjExIDI0MC4yMDUpIHJvdGF0ZSgtNDUpIiBzdHlsZT0iZmlsbDojZmYzMzAwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMjEuMzYzLDI0Ljc3M2wyLjYxMSwyLjYxMiwyLjQ1NS0yLjQ1NmEuMzI2LjMyNiwwLDAsMCwwLS40NjJsLTIuMzgtMi4zOFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6I2ZmMzMwMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzI3LjQ3Mi04LjM0N2EuMDYuMDYsMCwwLDAtLjA0NS0uMDQyLjA1Mi4wNTIsMCwwLDAtLjA1NS4wMTZMMzA2LjU5NCwxMi41NDRhLjA1My4wNTMsMCwwLDAtLjAxOC4wNGwwLC4wMTVhLjA1OC4wNTgsMCwwLDAsLjA0Mi4wNDUsMTYuNjQ0LDE2LjY0NCwwLDAsMCwxNi43NTItNC4xMzIsMTYuNjMxLDE2LjYzMSwwLDAsMCw0LjEtMTYuODU5IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiNmZjMzMDA7Ii8+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMzMi45MTgsMjMuOTQzbC41NzYtLjU3Nyw0LjUtNC41LjU3Ny0uNTc2YTEuMzM3LDEuMzM3LDAsMCwwLDAtMS44ODZsLTYuNDkxLTYuNDkxLTYuNTU4LDYuNTU4YS40MDkuNDA5LDAsMSwxLS41NzktLjU3OUwzMzEuNSw5LjMzNmwtLjcyNC0uNzI1YTEuMzM0LDEuMzM0LDAsMCwwLTEuODg1LDBsLTQuOTU5LDQuOTZoMGwtLjY5Mi42OTNhMS4zMzQsMS4zMzQsMCwwLDAsMCwxLjg4NWw3Ljc5NCw3Ljc5NGExLjMzNCwxLjMzNCwwLDAsMCwxLjg4NSwwIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiNmZjMzMDA7Ii8+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMyNS41NTcsNy4yNGExNy43LDE3LjcsMCwwLDEtMS42MDYsMS44NSwxNy41MDcsMTcuNTA3LDAsMCwxLTIuMTE4LDEuOGwxLjgwOSwxLjgwOCwzLjY4OS0zLjY4OFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6I2ZmMzMwMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzE2Ljk0MiwyOC4wMzhsLTIuNjEyLTIuNjExLTIuNDU1LDIuNDU1YS4zMjkuMzI5LDAsMCwwLDAsLjQ2M2wyLjM4LDIuMzhaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiNmZjMzMDA7Ii8+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMxMi4yODktMS44NDFhMi4zMjMsMi4zMjMsMCwwLDEtLjQ4Ni4yNjNsMS4zMjIsNi4zODcsMi45LTIuOTE1WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojZmYzMzAwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMTcuNTIsMjguNjE3LDMxNC44MzMsMzEuM2wyLjM4LDIuMzhhLjMyNy4zMjcsMCwwLDAsLjQ2MywwbDIuNDU1LTIuNDU1WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojZmYzMzAwOyIvPgo8cmVjdCBjbGFzcz0iY2xzXzEiIHg9IjMzMy43MjgiIHk9IjkuNDU3IiB3aWR0aD0iMi4xODYiIGhlaWdodD0iMS42MzYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yMTUuNzc2IDI0OC4xNTQpIHJvdGF0ZSgtNDUpIiBzdHlsZT0iZmlsbDojZmYzMzAwOyIvPgo8cmVjdCBjbGFzcz0iY2xzXzEiIHg9IjMyMy45NzYiIHk9IjE5LjY0OCIgd2lkdGg9IjIuMjIyIiBoZWlnaHQ9IjEuNjM1IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMjI1LjgzMiAyNDQuMjU2KSByb3RhdGUoLTQ1KSIgc3R5bGU9ImZpbGw6I2ZmMzMwMDsiLz4KPC9zdmc+';
const blueSatellite = 'data:image/svg+xml;charset=utf-8;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MS41NTcgNDIuMTciIHN0eWxlPSJ0cmFuc2Zvcm06c2NhbGUoMSwxKTsiIHdpZHRoPSIzMCIgaGVpZ2h0PSIzMCI+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMzOS4xMjgsNi41NjQsMzM2LjQ0MSw5LjI1bDIuMzgsMi4zOGEuMzI3LjMyNywwLDAsMCwuNDYzLDBsMi40NTUtMi40NTVaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiMwMDcwYzA7Ii8+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMzNi4wODcsMjQuOTMxbDMuNDcxLTMuNDcxYS4zMjQuMzI0LDAsMCwwLDAtLjQ1bC0xLjI3Ni0xLjI3Ni0zLjkyLDMuOTIyLDEuMjc2LDEuMjc1YS4zMTcuMzE3LDAsMCwwLC40NDksMCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojMDA3MGMwOyIvPgo8cmVjdCBjbGFzcz0iY2xzXzEiIHg9IjMzNy4yNjYiIHk9IjAuOTEyIiB3aWR0aD0iMy43OTkiIGhlaWdodD0iMy42OTMiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yMDkuMTQ2IDI0OS4wNjcpIHJvdGF0ZSgtNDUuMDEpIiBzdHlsZT0iZmlsbDojMDA3MGMwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMTYuNiwxLjMxM2wyLjg2MS0yLjg4TDMxMy4xMjktMi45YTIuMzUxLDIuMzUxLDAsMCwxLS4yNjEuNDgxWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojMDA3MGMwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMzguNTUsNS45ODVsLTIuNjEyLTIuNjEtMi40NTUsMi40NTRhLjMyOS4zMjksMCwwLDAsMCwuNDYzbDIuMzgsMi4zOFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6IzAwNzBjMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzQyLjM5MywyLjE0MmwyLjY4Ni0yLjY4Ni0yLjM4LTIuMzhhLjMyNi4zMjYsMCwwLDAtLjQ2MiwwTDMzOS43ODItLjQ2OVoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6IzAwNzBjMDsiLz4KPHJlY3QgY2xhc3M9ImNsc18xIiB4PSIzNDAuNDU1IiB5PSI0LjEwMSIgd2lkdGg9IjMuNzk5IiBoZWlnaHQ9IjMuNjkzIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMjEwLjQ2NyAyNTIuMjU4KSByb3RhdGUoLTQ1LjAxKSIgc3R5bGU9ImZpbGw6IzAwNzBjMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzEyLjQzNC0zLjRhLjQ0OC40NDgsMCwwLDEsLjAwNi0uMDYyLjUwOS41MDksMCwwLDEsLjAxOS0uMDU5LDEuNTg5LDEuNTg5LDAsMCwwLC4wMjQtLjI1OSwxLjU1NSwxLjU1NSwwLDAsMC0xLjU1Mi0xLjU1MiwxLjU1NSwxLjU1NSwwLDAsMC0xLjU1MywxLjU1MiwxLjU1NSwxLjU1NSwwLDAsMCwxLjU1MywxLjU1MywxLjU1NiwxLjU1NiwwLDAsMCwxLjUtMS4xNzMiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6IzAwNzBjMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzQyLjk3MSwyLjcybDIuNjExLDIuNjEyLDIuNDU2LTIuNDU2YS4zMjguMzI4LDAsMCwwLDAtLjQ2MmwtMi4zOC0yLjM4WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojMDA3MGMwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMjAuNzg1LDI0LjJsMi42ODYtMi42ODYtMi4zOC0yLjM4YS4zMjYuMzI2LDAsMCwwLS40NjIsMGwtMi40NTYsMi40NTZaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiMwMDcwYzA7Ii8+CjxyZWN0IGNsYXNzPSJjbHNfMSIgeD0iMzE4Ljg0NyIgeT0iMjYuMTU1IiB3aWR0aD0iMy43OTkiIGhlaWdodD0iMy42OTIiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yMzIuNDMxIDI0My4zOTUpIHJvdGF0ZSgtNDUpIiBzdHlsZT0iZmlsbDojMDA3MGMwOyIvPgo8cmVjdCBjbGFzcz0iY2xzXzEiIHg9IjMxNS42NTgiIHk9IjIyLjk2NSIgd2lkdGg9IjMuNzk5IiBoZWlnaHQ9IjMuNjkyIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMjMxLjExIDI0MC4yMDUpIHJvdGF0ZSgtNDUpIiBzdHlsZT0iZmlsbDojMDA3MGMwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMjEuMzYzLDI0Ljc3M2wyLjYxMSwyLjYxMiwyLjQ1NS0yLjQ1NmEuMzI2LjMyNiwwLDAsMCwwLS40NjJsLTIuMzgtMi4zOFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6IzAwNzBjMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzI3LjQ3Mi04LjM0N2EuMDYuMDYsMCwwLDAtLjA0NS0uMDQyLjA1Mi4wNTIsMCwwLDAtLjA1NS4wMTZMMzA2LjU5NCwxMi41NDRhLjA1My4wNTMsMCwwLDAtLjAxOC4wNGwwLC4wMTVhLjA1OC4wNTgsMCwwLDAsLjA0Mi4wNDUsMTYuNjQ0LDE2LjY0NCwwLDAsMCwxNi43NTItNC4xMzIsMTYuNjMxLDE2LjYzMSwwLDAsMCw0LjEtMTYuODU5IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiMwMDcwYzA7Ii8+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMzMi45MTgsMjMuOTQzbC41NzYtLjU3Nyw0LjUtNC41LjU3Ny0uNTc2YTEuMzM3LDEuMzM3LDAsMCwwLDAtMS44ODZsLTYuNDkxLTYuNDkxLTYuNTU4LDYuNTU4YS40MDkuNDA5LDAsMSwxLS41NzktLjU3OUwzMzEuNSw5LjMzNmwtLjcyNC0uNzI1YTEuMzM0LDEuMzM0LDAsMCwwLTEuODg1LDBsLTQuOTU5LDQuOTZoMGwtLjY5Mi42OTNhMS4zMzQsMS4zMzQsMCwwLDAsMCwxLjg4NWw3Ljc5NCw3Ljc5NGExLjMzNCwxLjMzNCwwLDAsMCwxLjg4NSwwIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiMwMDcwYzA7Ii8+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMyNS41NTcsNy4yNGExNy43LDE3LjcsMCwwLDEtMS42MDYsMS44NSwxNy41MDcsMTcuNTA3LDAsMCwxLTIuMTE4LDEuOGwxLjgwOSwxLjgwOCwzLjY4OS0zLjY4OFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMDYuNTc2IDguMzkxKSIgc3R5bGU9ImZpbGw6IzAwNzBjMDsiLz4KPHBhdGggY2xhc3M9ImNsc18xIiBkPSJNMzE2Ljk0MiwyOC4wMzhsLTIuNjEyLTIuNjExLTIuNDU1LDIuNDU1YS4zMjkuMzI5LDAsMCwwLDAsLjQ2M2wyLjM4LDIuMzhaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjU3NiA4LjM5MSkiIHN0eWxlPSJmaWxsOiMwMDcwYzA7Ii8+CjxwYXRoIGNsYXNzPSJjbHNfMSIgZD0iTTMxMi4yODktMS44NDFhMi4zMjMsMi4zMjMsMCwwLDEtLjQ4Ni4yNjNsMS4zMjIsNi4zODcsMi45LTIuOTE1WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojMDA3MGMwOyIvPgo8cGF0aCBjbGFzcz0iY2xzXzEiIGQ9Ik0zMTcuNTIsMjguNjE3LDMxNC44MzMsMzEuM2wyLjM4LDIuMzhhLjMyNy4zMjcsMCwwLDAsLjQ2MywwbDIuNDU1LTIuNDU1WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTMwNi41NzYgOC4zOTEpIiBzdHlsZT0iZmlsbDojMDA3MGMwOyIvPgo8cmVjdCBjbGFzcz0iY2xzXzEiIHg9IjMzMy43MjgiIHk9IjkuNDU3IiB3aWR0aD0iMi4xODYiIGhlaWdodD0iMS42MzYiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yMTUuNzc2IDI0OC4xNTQpIHJvdGF0ZSgtNDUpIiBzdHlsZT0iZmlsbDojMDA3MGMwOyIvPgo8cmVjdCBjbGFzcz0iY2xzXzEiIHg9IjMyMy45NzYiIHk9IjE5LjY0OCIgd2lkdGg9IjIuMjIyIiBoZWlnaHQ9IjEuNjM1IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMjI1LjgzMiAyNDQuMjU2KSByb3RhdGUoLTQ1KSIgc3R5bGU9ImZpbGw6IzAwNzBjMDsiLz4KPC9zdmc+';

let ifOrbit6 = true; // 卫星点是否依赖六根数运动
class SpaceClass {
  constructor(sateMapSDK, isNebula) {
    // 卫星管理器
    this.satelliteManager = new SatelliteManager(isNebula);
    this.pointClass = 
    window.sm = this.satelliteManager; // 这里为何要这样赋值，把 class 类都加载到 window 上性能能高到哪儿去？（刘扬）
    this.sateMapSDK = sateMapSDK || window.mapSDK;
    this.spaceObj = {};
    this.jiGuang = {};
    this.orbit_6 = new Orbit6(QTC3DEngine.EngineAPI); //六根数
    this.hermiteSpline = new HermiteSpline(); //平滑处理
    // this.qtGrid = new QTGridUtil(this.sateMapSDK || window.mapSDK); //网格
    this.initClickEvent();
    // this.initMb(); //目标
    this.init(isNebula); //卫星
    this.intervalHeatMap = undefined;
    this.ifNoData = true;
    this.initInterval(); //实时计算

    this.initHeatMap();

    this.beamVisible = false; // 包络显隐
    this.finishSatelliteLoad = false; // 监听是否加载完的哨兵
    
    this.initWebSocket();
  }

  getSatelliteList(){
    return this.satelliteManager.getPoints();
  }
  initClickEvent() {
    // this.sateMapSDK.on("clickFeatures", (e, featList) => {

    // });
    let map = this.sateMapSDK._coreMap._mapboxMap;
    let model = null;
    let that = this;

    // map.on("click", (e) => {
    //   //点击卫星点显示模型
    //   let params = mapSDK._saveGLParameters();
    //   const pick = QTC3DEngine.engine.scene.pick(e.point);
    //   console.log("pick", pick);
    //   // let entity;
    //   // if (pick) {
    //   //   entity = QTC3DEngine.engine.entities.getById(pick.id.id + "_guoqi");
    //   //   entity.billboard.show = true;
    //   // } else {
    //   //   for (let thisEntity of QTC3DEngine.engine.entities.values) {
    //   //     if (thisEntity.id.indexOf("guoqi") > -1) {
    //   //       thisEntity.billboard.show = false;
    //   //     }
    //   //   }
    //   // }
    //   // if (pick) {
    //   //     if (model) model.show = false
    //   //     model = pick.id.model
    //   //     model.show = true
    //   // } else {
    //   //     model.show = false
    //   // }
    //   mapSDK._restoreGLParameters(params);
    // });
  }
  initWebSocket() {
    let _this = this;
    let webSocket = new WebSocket(configUrl.satelliteUrl);
    webSocket.onopen = () => {
      console.log("已连接上服务器");
    };
    webSocket.onclose = () => {
      console.log("websocket close");
    };
    webSocket.onmessage = (e) => {
      parseMsg(e.data);
    };

    webSocket.onerror = (err) => {
      console.log("websocket", err);
    };

    function parseMsg(_d) {
      try {
        const data = JSON.parse(_d);
        // console.log(data, "data");
        if (window.satelliteSocketFunc) {
          window.satelliteSocketFunc(data);          
        }
        // if (window.getTargetListTableData) {
        //   window.getTargetListTableData(data);
        // }
        switch (data.XXLX) {
          case 641: // blue ji guang // todo 临时去掉
            {
              if (data.ZBNM && data.ZBNM > 0) {
                let id = data.ZBNM;
                if (!_this.jiGuang[id]) {
                  _this.jiGuang[id] = new MarkerAndLine(data);
                } else {
                  _this.jiGuang[id].update(data);
                }
              } else {
                console.error("蓝基地ZBNM为负值或0: ", data.ZBNM);
              }
            }
            break;
          case 323: // FieldAngX FieldAngY 红卫星 更新位置数据
          case 324: // FieldR
          case 326: // FieldAngX FieldAngY
            {
              if (!ifOrbit6) {
                if (data.ScID && data.ScID > 0) {
                  if (data.SatPos && data.SatPos.length > 0) {
                    let wxEntity = QTC3DEngine.engine.entities.getById(
                      data.ScID
                    );
                    // 更新位置点
                    if (wxEntity) {
                      // 依赖六根数不需要实时更新
                      // console.log('产生闭包');
                      wxEntity.position = new Cesium.CallbackProperty(() => {
                        return new Cesium.Cartesian3(...data.SatPos);
                      }, false);
                    }
                    //
                  }
                } else {
                  console.error("卫星ID为负值或0: ", data.ScID);
                }
              }
            }
            break;
        }
      } catch (e) {
        console.log("卫星数据格式化JSON错误", e);
        console.error(_d);
      }
    }
    window.getMsg = parseMsg;
  }
  /**
   * @author liuy
   * @description 停止动画
   */
  cancelAnimation() {
    this.satelliteManager.cancelAnimation();
  }
  setVisibleLabels(visible) {
    this.satelliteManager.setVisibleLabels(visible);
  }
  initHeatMap() {
    this.heatmap = new Heatmap();
    this.heatmapBlue = new Heatmap({
      sourceId: "heatmap-data-blue",
      layerId: "heatmap-layer-blue",
    });
    this.hideHeat();
  }
  initInterval() {
    let list = [];
    let beamlist = [];
    // 初始化闪烁图层
    this.flash = new FlashLayer();

    // 用于收集波束照到的圆圈
    let circleslist = [];
    for (const key in this.spaceObj) {
      if (key.includes("plot")) {
        list.push(this.spaceObj[key]);
      }
    }
    for (const key in this.spaceObj) {
      if (key.includes("beam")) {
        beamlist.push(this.spaceObj[key]);
      }
      if (key.includes("circles")) {
        circleslist.push(this.spaceObj[key]);
      }
    }
    let polygonList = [];
    let plg = [
      [116.79965262618714, 41.43273449046845],
      [152.5700301074121, 40.38077846926939],
      [150.85448300671595, -5.415628147822517],
      [116.55948741165344, -7.797301972049098],
      [99.9398282511616, 4.695365731486561],
      [96.62844054603192, 16.18869877450625],
      [116.79965262618714, 41.43273449046845],
    ];
    this.intervalHeatMap = setInterval(async () => {
      // if (this.beamVisible) {
      polygonList = [];
      for (let id in this.satelliteManager.pointMap) {
        let p = this.satelliteManager.pointMap[id];
        if (p.visible && p._scanConeVisible) {
          let cartographic = Cesium.Cartographic.fromCartesian(p.position); //笛卡尔坐标转换弧度
          let coordinates = [
            //弧度转换经纬度
            Cesium.Math.toDegrees(cartographic.longitude),
            Cesium.Math.toDegrees(cartographic.latitude),
          ];

          const point = turf.point(coordinates);
          const bool = turf.booleanPointInPolygon(point, turf.polygon([plg])); //判断点是否存在多边形内 （之前为何判断这个？）

          // if (bool) {
            let c = p.children.find((c) => c.id.includes("_scan"));
            if (c) {
              c.visible = true;

              polygonList.push({
                type: "circle",
                coordinates: coordinates,
                radius: c.bottomRadius,
              });
            }
          // } else {
          //   let c = p.children.find((c) => c.id.includes("_scan"));
          //   if (c) {
          //     c.visible = false;
          //   }
          // }
        }
      }
      // old version
      // for (let index = 0; index < beamlist.length; index++) {
      //   const beam = beamlist[index];
      //   const circles = circleslist[index];

      //   const car3 = beam.beam.position.getValue(Cesium.JulianDate.now()); //获取实时的位置
      //   let cartographic = Cesium.Cartographic.fromCartesian(car3); //笛卡尔坐标转换弧度
      //   let coordinates = [
      //     //弧度转换经纬度
      //     Cesium.Math.toDegrees(cartographic.longitude),
      //     Cesium.Math.toDegrees(cartographic.latitude),
      //   ];
      //   const point = turf.point(coordinates);
      //   const bool = turf.booleanPointInPolygon(point, turf.polygon([plg])); //判断点是否存在多边形内
      //   if (bool) {
      //     beam.showSelf();
      //     circles.showSelf();
      //     if (beam.beam.show !== false) {
      //       polygonList.push({
      //         type: "circle",
      //         coordinates: coordinates,
      //         radius: beam.beam.cylinder.bottomRadius._value,
      //       });
      //     }
      //   } else {
      //     beam.hideSelf();
      //     circles.hideSelf();
      //   }
      // }

      // 请求计算服务 点是否在面内
      let pointList = [];
      if (polygonList.length > 0) {
        for (let k in mapSDK.getObjectMap()) {
          let o = mapSDK.getObjFromMapById(k);
          if (o.plotType === "point" && o.visible) {
            pointList.push({
              id: o.id,
              coordinates: o.controlPoints,
            });
          }
        }
        if (pointList.length > 0) {
          let res = await this.getPointIn(polygonList, pointList);
          // console.log("计算", res);
          if (res && res.data) {
            let features = [];
            res.data.map((id) => {
              let o = mapSDK.getObjFromMapById(id);
              if (o) {
                features.push({
                  type: "Feature",
                  geometry: {
                    type: "Point",
                    coordinates: o.controlPoints,
                  },
                });
              }
            });
            // console.log("features", features);
            if (features.length > 0) {
              this.flash.update(features);
              this.ifNoData = false;
            }
          }
        }
      }
      if (this.ifNoData) {
        this.flash.update([]);
      }
      // } else {
      //   this.flash.update([]);
      // }

      /**
       * 获得geoJSON坐标更新热力图
       * this.heatmap.update(geoJSONArray)
       */
      const feature = this.getSatellitesGeoJSON("red");
      this.heatmap.update(feature);
      const featureBlue = this.getSatellitesGeoJSON("blue");
      this.heatmapBlue.update(featureBlue);
    }, 2000);
  }
  initMb() {
    window.satelliteJson.data.forEach((item) => {
      //目标上图
      const list = [
        ...item["LFJC"],
        ...item["LFFJ"],
        ...item["HFJC"],
        ...item["HFFJ"],
      ];
      list.forEach((mb) => {
        const controlPoints = [
          mb["XHCS"]["CSWZJD"] * 1,
          mb["XHCS"]["CSWZWD"] * 1,
        ];
        for (const key in mbCodeDict) {
          if (mb["CSCS"]["VEHICLETYPE"].includes(key)) {
            mb["XHCS"].code = mbCodeDict[key];
          }
        }
        if (!mb["XHCS"].code) return;

        const pointStyle = this.getPointStyle(controlPoints, mb["XHCS"].code, {
          color: "#0000FF",
          rotation: mb["XHCS"]["CSZTFW"],
          name: mb["XHCS"]["EQUIPMENTNAME"],
          id: mb["XHCS"]["ZBNM"],
        });
        if (!this.spaceObj["plot" + mb["XHCS"]["ZBNM"]]) {
          this.spaceObj["plot" + mb["XHCS"]["ZBNM"]] = new QTMap.QTMapObject(
            this.sateMapSDK,
            pointStyle
          );
          this.spaceObj["plot" + mb["XHCS"]["ZBNM"]].addToMap();
        } else {
          // this.spaceObj[mb['XHCS']['ZBNM']].spreadUpdate({
          //     controlPoints,
          //     rotation: mb['XHCS']['CSZTFW'],
          // })
          this.spaceObj["plot" + mb["XHCS"]["ZBNM"]].updateControlPoints(
            controlPoints
          );
        }
      });
    });
  }
  /**
   * @author liuy
   * @description 这里加了个参数，"Nebula" 星云的意思，这里新加的需求，要根据变量来配置是否显示星云和卫星图进行切换，如果需要就在外面实例化SpaceClass对象时，调下 init 把这个值传进去
   * @param {boolean} isNebula 
   */
  init(isNebula) {
    let mbList = [];
    for (const key in this.spaceObj) {
      if (key.includes("plot")) {
        mbList.push(this.spaceObj[key]);
      }
    }
    window.satelliteJson.data.forEach((item) => {
      item["HFWX"].forEach((wx) => {
        // if (wx['ZWMC'] != "火眼三号03星") return;
        // if (!wx["GDLX"]) return;
        const uId = uuid();
        const id = wx.ZBNM;
        this.add(
          id,
          isNebula,
          "red",
          {
            semiMajorAxis: wx["GDBCZ"] * 1,
            eccentricity: wx["GDPXL"] * 1,
            inclination: wx["GDQJ"] * 1,
            rightAscensionOfAscendingNode: wx["SJDCJ"] * 1,
            argumentOfPeriapsis: wx["JDDFJ"] * 1,
            trueAnomaly: wx["PJDJ"] * 1,
          },
          wx["ZWMC"],
          wx["GDLX"],
          wx["WXLX"],
          mbList
        );
      });
      setTimeout(() => {
        let countIndex = 0;
        item["LFWX"].forEach((wx, index) => {
          countIndex = index;
          // if (!wx["GDLX"]) return;
          const uId = uuid();
          const id = wx.ZBNM;
          this.add(
            id,
            isNebula,
            "blue",
            {
              semiMajorAxis: wx["GDBCZ"] * 1,
              eccentricity: wx["GDPXL"] * 1,
              inclination: wx["GDQJ"] * 1,
              rightAscensionOfAscendingNode: wx["SJDCJ"] * 1,
              argumentOfPeriapsis: wx["JDDFJ"] * 1,
              trueAnomaly: wx["PJDJ"] * 1,
            },
            wx["ZWMC"],
            wx["GDLX"],
            mbList
          );
        });
        if(countIndex == item["LFWX"].length - 1) {
          this.finishSatelliteLoad = true; 
        }
      }, 1000);
    });
  }
  add(id, isNebula, type, option, satelliteName, trackType, satelliteType, mbList) {
    let orbitPositions = [];
    for (let angle = 0; angle <= 540; angle++) {
      const coord = this.orbit_6.analysis(
        //解析六根数
        option.semiMajorAxis,
        option.eccentricity,
        option.inclination,
        option.rightAscensionOfAscendingNode,
        option.argumentOfPeriapsis,
        option.trueAnomaly + angle
      );
      orbitPositions.push([coord.lon, coord.lat, coord.height]);
    }
    const pointObj = this.orbit_6.analysis(
      //解析六根数
      option.semiMajorAxis,
      option.eccentricity,
      option.inclination,
      option.rightAscensionOfAscendingNode,
      option.argumentOfPeriapsis,
      option.trueAnomaly
    );

    //卫星点
    const positions = this.hermiteSpline.getSmooth(orbitPositions, 10); //平滑处理,count值越大，越平滑，但不建议太大，占内存
    const startTime = Cesium.JulianDate.now(); //当前卫星上图的时间

    this.satelliteManager.addPoint({
      id: "satellite" + id,
      isNebula,
      position: positions[0],
      color:
        type == "red"
          ? Cesium.Color.fromCssColorString("rgba(241,89,77,0.88)")
          : Cesium.Color.fromCssColorString("rgba(36,127,242,0.88)"),
      outlineColor:
        type == "red"
          ? Cesium.Color.fromCssColorString("rgba(245,133,125,0.88)")
          : Cesium.Color.fromCssColorString("rgba(115,175,245,0.88) "),
      outlineWidth: 2,
      // 轨道
      trackLine: trackType != "3" ? true : false, // 去掉高轨卫星
      positions,
      startTime,
      speed: 1 * 100 * 10, //秒为单位
      camp: type == "red" ? "red" : "blue",
      // 文字
      text: satelliteName,
      textFillColor: "#c1d2ec",
      textColor: "#000",
      fill: true,
      // 波束
      scanCone: trackType == "1" ? true : false,
      angle: 45,
    });

    return;

    this.spaceObj["satellite" + id] = new Maker({
      id: id,
      heatId: id + "_satellite_" + type,
      engine: QTC3DEngine.engine,
      positions, //坐标集合
      color: type, //颜色
      satelliteName, //名称
      height: pointObj.height, //高度，用于计算文字显示位置
      startTime, //点上图的时间
      speed: 1 * 60 * 10, //秒为单位
      text: satelliteName,
      textFillColor: "#c1d2ec",
      textColor: "#000",
      fill: true,
    });

    // 去掉高轨卫星
    if (trackType != "3") {
      this.spaceObj["orbit" + id] = new Satellite2(
        QTC3DEngine.engine,
        orbitPositions,
        type,
        this.spaceObj["satellite" + id].maker
      ); //卫星轨道
    }
    if (trackType == "1") {
      let angle = 45; //波束张角
      //波束
      this.spaceObj["beam" + id] = new Beam2(QTC3DEngine.engine, {
        angle: angle,
        coor: [pointObj.lon, pointObj.lat, pointObj.height],
        height: pointObj.height,
        color: type,
        pointEntity: this.spaceObj["satellite" + id].maker.position,
        pEntity: this.spaceObj["satellite" + id].maker,
        satelliteType,
        mbList,
      });

      const circleEntity = new Circle(
        "circleSource_checkId",
        this.spaceObj["satellite" + id].maker
      );
      circleEntity.load(id, this.spaceObj["beam" + id].beam, false, {
        height: pointObj.height,
        angle,
      });
      this.spaceObj["circles" + id] = circleEntity;
    }
    // requestAnimationFrame(rAFItem)
    // const that = this
    // function rAFItem(params) {
    //     const car3 = that.spaceObj["satellite" + id].maker.position.getValue(Cesium.JulianDate.now())
    //     let cartographic = Cesium.Cartographic.fromCartesian(car3)
    //     let point = [
    //         Cesium.Math.toDegrees(cartographic.longitude),
    //         Cesium.Math.toDegrees(cartographic.latitude)
    //     ]
    //     const beamStyle = that.getBeamStyle(point, cartographic.height, type)
    //     if (!that.spaceObj["beam" + id]) {
    //         that.spaceObj["beam" + id] = new Beam(mapSDK, QTC3DEngine.engine, beamStyle)
    //     }
    //     else {
    //         that.spaceObj["beam" + id].update({
    //             controlPoints: point,
    //             height: cartographic.height
    //         })
    //     }
    //     requestAnimationFrame(rAFItem)
    // }
  }
  getBeamPositionAndRange(position, height, angle) {
    const radius = height * Math.tan((angle / 180) * Math.PI); //根据波束的长度使用三角函数计算波束半径
    const car3 = position.getValue(Cesium.JulianDate.now()); //获取实时的位置
    let cartographic = Cesium.Cartographic.fromCartesian(car3); //笛卡尔坐标转换弧度
    let point = [
      //弧度转换经纬度
      Cesium.Math.toDegrees(cartographic.longitude),
      Cesium.Math.toDegrees(cartographic.latitude),
      cartographic.height,
    ];
    const circle = turf.circle([point[0], point[1]], radius, {
      steps: 10,
      units: "meters",
    });
    return {
      range: circle,
      point,
      radius,
    };
  }
  update() {}
  getBeamStyle(controlPoints, height, color) {
    const beamStyle = {
      controlPoints: controlPoints,
      code: "10:305020000100",
      attributes: {},
      visible: true,
      baseZoom: 4,
      zoomVisible: true,
      styles: [
        {
          rtti: "QT3DStyleNode",
          options: {
            visible: true,
          },
          children: [
            {
              rtti: "QT3DBeamStyle",
              id: "94a5996f2f2dd85a9151e611a2e28247",
              options: {
                visible: true,
                "beam-length": height,
                "beam-height": height,
                "beam-fillColor": color,
                "beam-opacity": 0.05,
                "beam-heading": 0,
                "beam-pitch": 0,
                "beam-roll": 0,
                "beam-angle": 15,
                "beam-type": "gradient",
                "beam-ringColor": color,
                "beam-ringWidth": 0.05,
                "beam-ringNum": 12,
                "beam-speed": 0.007,
                "beam-fill": true,
              },
            },
          ],
        },
      ],
    };
    return beamStyle;
  }
  getLineStyle(controlPoints, height, color) {
    const polylineStyle = {
      controlPoints: controlPoints,
      code: "10:202020000100",
      attributes: {},
      baseZoom: 4,
      styles: [
        {
          rtti: "QT3DStyleNode",
          options: {
            visible: false,
          },
          children: [
            {
              rtti: "QT3DLineStyle",
              options: {
                visible: true,
                layerOpacity: 1,
                "line-color": color,
                "line-thick": 10,
                "line-width": 0.2,
                "line-height": height,
                "line-opacity": 0.5,
                "line-side-color": "#129EFF",
                "line-side-opacity": 0.5,
                "line-side-visible": false,
                "line-divide-n": 1,
                "line-divide-color": "#ff9913",
                "line-divide-opacity": 0.5,
                "line-divide-width": 5,
                "line-divide-type": "dash",
                "line-divide-visible": false,
                "line-divide-dashlength": 64,
                "line-divide-dasharray": [20, 1],
                "line-shadow-color": "#111111",
                "line-shadow-opacity": 0.5,
                "line-shadow-visible": false,
                isArrow: false,
                "spatial-form": "space",
                "line-height-spline": [
                  [0, height],
                  [0.5, height],
                  [1, height],
                ],
                "scale-smooth": 100,
              },
            },
          ],
        },
      ],
    };
    return polylineStyle;
  }
  getPointStyle(controlPoints, code, option) {
    const pointStyle = {
      controlPoints: controlPoints,
      code: code,
      attributes: option,
      visible: true,
      baseZoom: "4",
      zoomVisible: true,
      geometryImmutable: false,
      styles: [
        {
          rtti: "QT2DStyleNode",
          options: {
            visible: true,
          },
          children: [
            {
              rtti: "QTSymbolStyle",
              options: {
                visible: true,
                scale: 1,
                rotation: option.rotation || 0,
                offset: [0, 0],
                "enable-rotation": true,
                "use-icon-rotaion": false,
                width: PlotDict[code].width,
                height: PlotDict[code].height,
                type: code,
                color: option.color || "#FF0000",
                isMirror: false,
                isMirrorY: false,
                opacity: 1,
                cls: "cls_1",
                "svg-text-visible": false,
                "svg-text": "",
                "svg-text-offset": [0, 0],
                "svg-text-fill": "#000000",
                "svg-stroke-width": 5,
                "svg-lining-visible": false,
                "svg-inner-lining-color": "#FFFFFF",
                "svg-outer-lining-color": "#FFFFFF",
                rotationAlignment: "map",
                "use-object-name": true,
                "dynamic-mirror": [false, false, false, false],
                "dynamic-mirrorY": [false, false, false, false],
              },
            },
            {
              rtti: "QTLabelStyle",
              options: {
                visible: false,
                scale: 1,
                "enable-rotation": false,
                "use-icon-rotaion": false,
                "label-visible": false,
                text: option.name,
                "label-rotation": 0,
                "label-offset": [0, 1],
                "label-color": "#FF0000",
                "label-opacity": 1,
                "label-spacing": 0,
                "label-size": 16,
                "label-type": "黑体",
                "label-anchor": "top",
                "label-halo-color": "#FFFFFF",
                "label-halo-width": 0,
                "text-max-width": 10,
                "text-justify": "center",
                "text-collision": false,
                "use-object-name": true,
              },
            },
          ],
        },
        {
          rtti: "QT3DStyleNode",
          options: {
            visible: true,
          },
          children: [
            {
              rtti: "QT3DSymbolModelStyle",
              options: {
                "layer-opacity": 1,
                visible: true,
                "extrude-height": 1,
                cls: "cls_1",
                type: code,
                color: option.color || "#FF0000",
                width: PlotDict[code].width,
                height: PlotDict[code].height,
                isMirror: false,
                isMirrorY: false,
                opacity: 1,
                scale: 1,
                rotation: option.rotation || 0,
                immediatelyUpdate: false,
                xAnchor: 50,
                yAnchor: 50,
                offset: [0, 0],
                "svg-text-visible": false,
                "svg-text": "",
                "svg-text-offset": [0, 0],
                "svg-text-fill": "#000000",
                "svg-stroke-width": 5,
                "svg-lining-visible": false,
                "svg-inner-lining-color": "#FFFFFF",
                "svg-outer-lining-color": "#FFFFFF",
                dynamicMirrorX: [],
                dynamicMirrorY: [],
                dynamicOffset: [],
                "point-height": 11000,
                "spatial-form": "parallel-ground", //parallel-ground  //camera
                "model-code": "",
                "model-heading": 0,
                "model-pitch": 0,
                "model-roll": 0,
                "model-scale": 1,
                "model-outline-color": "#FFFFFF",
                "model-outline-width": 0,
                "model-material": "#FFFFFF",
                "model-material-mode": 0,
                "model-size-type": "visual",
                "model-pixel-size": 50,
                "model-nodes-animation": {},
                "use-object-name": true,
              },
              children: [
                {
                  rtti: "QT3DHeightLineStyle",
                  options: {
                    visible: false,
                    "line-color": "#129EFF",
                    "line-type": "dash",
                    "line-width": 1,
                    "line-opacity": 0.5,
                    "line-height": 11000,
                  },
                },
              ],
            },
            {
              rtti: "QT3DTreeLabelStyle",
              options: {
                "layer-opacity": 1,
                visible: false,
                text: option.name,
                "label-color": "#FF0000",
                "label-opacity": 1,
                "label-spacing": 0,
                "label-size": 30,
                "label-type": "黑体",
                "label-anchor": "center",
                "label-halo-color": "#FFFFFF",
                "label-halo-width": 0,
                "enable-rotation": false,
                "label-offset": [0, 40],
                "label-rotation": 0,
                "label-visible": false,
                scale: 1,
                "text-max-width": 10,
                "text-justify": "center",
                "point-height": 11000,
                "spatial-form": "parallel-ground",
                "use-object-name": true,
              },
            },
          ],
        },
      ],
    };
    return pointStyle;
  }
  getPointIn(polygonList, pointList) {
    if (!configUrl || !configUrl.getPointInUrl) {
      console.log('url 地址无效');
      return;
    }
    return fetch(configUrl.getPointInUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        polygonList: polygonList,
        pointList: pointList,
      }),
    }).then((res) => res.json());
    // .then((data) => {
    //   console.log("计算", data);
    // })
    // .catch((err) => console.error("计算服务错误", err));
  }

  /**
   * 获得某个方别的卫星坐标的geoJSON
   */
  getSatellitesGeoJSON(camp = "red") {
    //
    let features = [];
    for (let k in this.satelliteManager.pointMap) {
      let p = this.satelliteManager.pointMap[k];
      if (p.options.camp === camp) {
        const cartographic = Cesium.Cartographic.fromCartesian(p.position);
        const longitude = Cesium.Math.toDegrees(cartographic.longitude);
        const latitude = Cesium.Math.toDegrees(cartographic.latitude);
        features.push({
          type: "Feature",
          geometry: {
            type: "Point",
            coordinates: [longitude, latitude],
          },
          properties: {
            weight: 0.1,
          },
        });
      }
    }
    return features;
    // old version
    // const entities = QTC3DEngine.engine.entities.values.filter(
    //   (entity) => entity.heatId && entity.heatId.includes("satellite_" + camp)
    // );
    // const features = [];
    // entities.forEach((entity) => {
    //   if (entity && entity.position) {
    //     const cartesian = entity.position.getValue(Cesium.JulianDate.now());
    //     const cartographic = Cesium.Cartographic.fromCartesian(cartesian);
    //     const longitude = Cesium.Math.toDegrees(cartographic.longitude);
    //     const latitude = Cesium.Math.toDegrees(cartographic.latitude);
    //     features.push({
    //       type: "Feature",
    //       geometry: {
    //         type: "Point",
    //         coordinates: [longitude, latitude],
    //       },
    //       properties: {
    //         weight: 0.1,
    //       },
    //     });
    //   }
    // });
    // return features;
  }

  hide(name) {
    //
    console.log(name);
    switch (name) {
      case "orbit":
        this.satelliteManager.trackLineVisible = false;
        break;
      case "beam":
        this.satelliteManager.scanConeVisible = false;
        break;
    }
    // old version
    // for (const key in this.spaceObj) {
    //   if (key.includes(name)) {
    //     const element = this.spaceObj[key];
    //     element.hide();
    //   }
    // }
    // if (name === "beam") {
    //   this.beamVisible = false;
    //   for (const key in this.spaceObj) {
    //     if (key.includes("circles")) {
    //       const element = this.spaceObj[key];
    //       element.hide();
    //     }
    //   }
    // }
  }

  // 显示隐藏entity
  makeEntityVisible(id, visible) { //  -----这里建议以后改个方法名字，别叫 makeEntityVisible 应叫 " makePrimiteVisible "，因为卫星的点全部用 Cesium 的 primite 片元着色器生成的 (刘扬)
    let sId = "satellite" + id;
    this.satelliteManager.setVisibleById(sId, visible);
    // old version
    // this.viewer = QTC3DEngine.engine;
    // let myentity = this.viewer.entities.getById(id);
    // if (myentity) {
    //   myentity.show = visible;
    // }
    // // 显隐轨道
    // let o = this.spaceObj["orbit" + id];
    // if (o) {
    //   visible ? o.showSelf() : o.hideSelf();
    // }
    // // 显隐波束
    // let b = this.spaceObj["beam" + id];
    // if (b) {
    //   // b.pVisible = visible;
    //   visible ? b.showSelf() : b.hideSelf();
    // }
    // // 显隐波束圆
    // let c = this.spaceObj["circles" + id];
    // if (c) {
    //   // c.pVisible = visible;
    //   visible ? c.showSelf() : c.hideSelf();
    // }
  }
  // 销毁卫星
  destroySatellite(id){
    let sId = "satellite" + id;
    this.satelliteManager.removeById(sId);
  }
  // 双击卫星时卫星位置经纬度跳转 （刘扬）
  flyTo(entityId) {
    //取消选中部分
    Object.values(this.satelliteManager.pointMap).forEach(v => {v.textVisible=false})

    let sId = "satellite" + entityId;
    let p = this.satelliteManager.pointMap[sId];
    if (p) {
      let coordinates = p.coordinates;
      map.flyTo({ center: [coordinates[0], coordinates[1]] });
      p.textVisible = true;
    }
    // this.viewer = QTC3DEngine.engine;
    // let myentity = this.viewer.entities.getById(entityId);
    // if (!myentity) return;
    // if (!myentity.position.getValue) return;
    // let position = myentity.position.getValue(Cesium.JulianDate.now);
    // let cartPosition = Cesium.Cartographic.fromCartesian(position);
    // let lon = Cesium.Math.toDegrees(cartPosition.longitude);
    // let lat = Cesium.Math.toDegrees(cartPosition.latitude);

    // let flyOption = {
    //   duration: 2,
    //   maximumHeight: 100000,
    //   // offset: new Cesium.
    // };

    // this.sateMapSDK.map.flyTo({ center: [lon, lat] });
  }

  show(name) {
    //
    switch (name) {
      case "orbit":
        this.satelliteManager.trackLineVisible = true;
        break;
      case "beam":
        this.satelliteManager.scanConeVisible = true;
        break;
    }
    // old version
    // for (const key in this.spaceObj) {
    //   if (key.includes(name)) {
    //     const element = this.spaceObj[key];
    //     element.show();
    //   }
    // }

    // if (name === "beam") {
    //   this.beamVisible = true;
    //   for (const key in this.spaceObj) {
    //     if (key.includes("circles")) {
    //       const element = this.spaceObj[key];
    //       element.show();
    //     }
    //   }
    // }
  }

  showHeat(camp) {
    switch (camp) {
      case "red":
        this.heatmap.showLayer();
        break;
      case "blue":
        this.heatmapBlue.showLayer();
        break;
      default:
        this.heatmap.showLayer();
        this.heatmapBlue.showLayer();
        break;
    }
  }

  hideHeat(camp) {
    switch (camp) {
      case "red":
        this.heatmap.hideLayer();
        // this.heatmap.destroyLayer();
        // this.flash.update([]);
        break;
      case "blue":
        this.heatmapBlue.hideLayer();
        // this.heatmapBlue.destroyLayer();
        // this.flash.update([]);
        break;
      default:
        this.heatmap.hideLayer();
        this.heatmapBlue.hideLayer();
        // this.heatmap.update([]);
        // this.heatmapBlue.update([]);
        // this.heatmap.destroyLayer();
        // this.heatmapBlue.destroyLayer();
        // this.flash.update([]);
        break;
    }
  }
  destroyHeatMap () {
    this.ifNoData = true;
    this.heatmap.destroyLayer();
    this.heatmapBlue.destroyLayer();
    this.flash.update([]);
    clearInterval(this.intervalHeatMap);
  }
}
class Maker {
  constructor(option) {
    this.viewer = option.engine;
    this.maker = undefined;
    this.add(option);
  }

  addBillBord(option) {
    this.canvasObj = {};
    let wid = 0;
    const canvas = document.createElement("canvas");
    // const canvas = document.getElementById("canvas-a")
    const ctx = canvas.getContext("2d");
    ctx.font = 12 + "px Microsoft YaHei";
    const textWidth = ctx.measureText(option.text).width + wid;
    const width = textWidth + 50;
    
    // console.log(option.text+"option.width"+textWidth)

    canvas.width = width;
    canvas.height = 20;
    ctx.fillStyle = option.textFillColor || "rgba(29,80,142,0.6)";
    ctx.lineWidth = 2;
    ctx.strokeStyle = option.textStrokeColor || "rgba(95,172,253,0.68)";
    ctx.shadowBlur = 2;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;
    ctx.shadowColor = "rgba(0,0,0,0.4)";
    if (option.fill) {
      ctx.fillRect(2, 2, width - 4, 16, 4); // todo
      ctx.fill();
      ctx.stroke();
    }
    ctx.font = 12 + "px Microsoft YaHei";
    ctx.textAlign = "center";
    ctx.strokeStyle = option.textOutlineColor || "rgba(0, 0, 0, 0)";
    if (!option.fill) ctx.strokeText(option.text, width / 2 + wid, 14);
    ctx.fillStyle = option.textColor;
    ctx.fillText(option.text, width / 2 + wid, 14);

    let heightReference = option.ground
      ? Cesium.HeightReference.CLAMP_TO_GROUND
      : Cesium.HeightReference.NONE;
    // alert(width)
    let img = new Image();
    // let img2 = new Image();
    if (option.color === "red") {  // 这里的卫星贴图无效 （刘扬）
      img.src = "";
      img2.src = redSatellite;
    } else {
      img.src = "";
      img2.src = blueSatellite;
    }

    let that = this;
    img.onload = function () {
      // console.log("option.text"+option.text)
      // debugger
      let imageCanvas = document.createElement("canvas");
      let imagectx = imageCanvas.getContext("2d");
      imagectx.drawImage(img, 0, 0, 80, 50);
      img = imageCanvas;
      ctx.drawImage(img, 0, 0, 80, 50);

      that.canvasObj[option.id] = ctx.canvas.toDataURL();

      that.entity = null;
      let offsetWidth = 80;
      if (textWidth > 110) {
        offsetWidth = 110;
      }
      if (textWidth < 70) {
        offsetWidth = 70;
      }
      let e = that.viewer.entities.getById(option.id + "_guoqi");
      if (e) {
        that.viewer.entities.remove(e);
      }
      console.log('产生闭包');
      const entity = that.viewer.entities.add({
        // show: option.show ?? true,
        id: option.id + "_guoqi",
        position: new Cesium.CallbackProperty(() => {
          return that.maker.position.getValue(Cesium.JulianDate.now());
        }, false), //,that.getPosition(option.positions, option.startTime, option.speed),
        // point :{
        //     pixelSize:20,
        //     color:Cesium.Color.RED
        // },
        // ellipse:{
        //     semiMajorAxis:100,
        //     semiM
        // },
        // billboard: {
        //   scale: 100,
        //   image: option.color == "red"
        //   ? redSatellite
        //   : blueSatellite,
        //   width: width,
        //   height: 20,
        //   verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        //   pixelOffset: new Cesium.Cartesian2(
        //     ...(option.offset || [offsetWidth, 10])
        //   ),
        //   eyeOffset: new Cesium.Cartesian3(0, 0, -999),
        //   heightReference: heightReference,
        //   show: true,
        //   // disableDepthTestDistance: Number.POSITIVE_INFINITY
        // },
        heatId: option.heatId,
        description: option.description,
      });

      if (option.smooth) {
        that.hermiteSpline.plotCallBack[option.id] = {
          cartesin3: [],
          speed: 1,
          startTime: QTC3DEngine.engine._clock.currentTime,
          position: option.position,
        };
        that.hermiteSpline.setPostion(entity, option.id);
      }

      return entity;
    };

    // img2.onload = function () {
    //   // console.log("option.text"+option.text)
    //   // debugger
    //   let imageCanvas = document.createElement("satelliteCanvas");
    //   let imagectx = imageCanvas.getContext("2d");
    //   imagectx.drawImage(img2, 0, 0, 160, 100);
    //   img2 = imageCanvas;
    //   ctx.drawImage(img2, 0, 0, 160, 100);

    //   that.canvasObj[option.id] = ctx.canvas.toDataURL();

    //   that.entity = null;
    //   let offsetWidth = 160;
    //   if (textWidth > 110) {
    //     offsetWidth = 110;
    //   }
    //   if (textWidth < 70) {
    //     offsetWidth = 70;
    //   }
    //   let e = that.viewer.entities.getById(option.id + "_weixing");
    //   if (e) {
    //     that.viewer.entities.remove(e);
    //   }
    //   const entity = that.viewer.entities.add({
    //     // show: option.show ?? true,
    //     id: option.id + "_weixing",
    //     position: new Cesium.CallbackProperty(() => {
    //       return that.maker.position.getValue(Cesium.JulianDate.now());
    //     }, false), //,that.getPosition(option.positions, option.startTime, option.speed),
    //     // point :{
    //     //     pixelSize:20,
    //     //     color:Cesium.Color.RED
    //     // },
    //     // ellipse:{
    //     //     semiMajorAxis:100,
    //     //     semiM
    //     // },
    //     billboard: {
    //       scale: 100,
    //       image: option.color == "red"
    //       ? redSatellite
    //       : blueSatellite,
    //       width: width,
    //       height: 40,
    //       verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
    //       pixelOffset: new Cesium.Cartesian2(
    //         ...(option.offset || [offsetWidth, 10])
    //       ),
    //       eyeOffset: new Cesium.Cartesian3(0, 0, -999),
    //       heightReference: heightReference,
    //       show: true,
    //       // disableDepthTestDistance: Number.POSITIVE_INFINITY
    //     },
    //     heatId: option.heatId,
    //     description: option.description,
    //   });

    //   if (option.smooth) {
    //     that.hermiteSpline.plotCallBack[option.id] = {
    //       cartesin3: [],
    //       speed: 1,
    //       startTime: QTC3DEngine.engine._clock.currentTime,
    //       position: option.position,
    //     };
    //     that.hermiteSpline.setPostion(entity, option.id);
    //   }

    //   return entity;
    // };
  }
  add(option) {
    // debugger
    let e = this.viewer.entities.getById(option.id);
    if (e) {
      this.viewer.entities.remove(e);
    }
    this.maker = this.viewer.entities.add({
      id: option.id,
      position: this.getPosition(
        option.positions,
        option.startTime,
        option.speed
      ), // todo 临时去掉
      point: {
        pixelSize: 640, //卫星点的像素大小 19014488.230875265
        color:
          option.color == "red"
            ? Cesium.Color.fromCssColorString("rgba(241,89,77,0.88)")
            : Cesium.Color.fromCssColorString("rgba(36,127,242,0.88)"),
        outlineColor:
          option.color == "red"
            ? Cesium.Color.fromCssColorString("rgba(245,133,125,0.88)")
            : Cesium.Color.fromCssColorString("rgba(115,175,245,0.88) "),
        outlineWidth: 2,
        scaleByDistance: new Cesium.NearFarScalar(19014488, 1, 62624631, 0.2),
      },
      // billboard: {
      //   image: option.color == "red"
      //           ? redSatellite
      //           : blueSatellite,
      //   width: 640,
      //   height: 640,
      //   scale: 10.0,
      //   verticalOrigin: Cesium.VerticalOrigin.BOTTOM
      // },
      // label: {
      //   text: option.satelliteName,
      //   font: "14pt sans-serif",
      //   style: Cesium.LabelStyle.FILL_AND_OUTLINE,
      //   outlineWidth: 2,
      //   verticalOrigin: Cesium.VerticalOrigin.TOP,
      //   pixelOffset: new Cesium.Cartesian2(0, 164)
      // },
      // label: {
      //     text: option.satelliteName,
      //     font: "12px Microsoft YaHei",
      //     fillColor: QTC3DEngine.EngineAPI.Color.BLACK,
      //     pixelOffset: new QTC3DEngine.EngineAPI.Cartesian2(0, 15), //偏移位置
      //     distanceDisplayCondition: new QTC3DEngine.EngineAPI.DistanceDisplayCondition(0, option.height * 10) //一定范围内显示
      // }
    });
    this.addBillBord(option);
  }
  getPosition(positions, startTime, speed) {
    let _this = this;
    // console.log('产生闭包');
    return new Cesium.CallbackProperty((time, b) => {
      if (!ifOrbit6) {
        return positions[0];
      }
      //实时处理，类似requestAnimationFrame
      let result = null;
      // 动画处理逻辑，根据业务需要进行拓展
      var currentTime = Cesium.JulianDate.now();
      var elapsedTime = Cesium.JulianDate.secondsDifference(
        currentTime,
        startTime
      );
      if (elapsedTime >= speed) {
        result = positions[positions.length - 1];
      } else {
        var sliceIndex = parseInt(
          Math.ceil((elapsedTime.toFixed(2) / speed) * positions.length) - 1
        );
        result = positions[sliceIndex];
      }
      return result;
    }, false);
  }
  update(old_p, new_p) {
    // this.maker.position = QTC3DEngine.EngineAPI.Cartesian3.fromDegrees(...coor)
    if (old_p.toString() != new_p.toString()) {
      this.hermiteSpline.plotCallBack[id].cartesin3.push(
        ...this.hermiteSpline.getSmooth([old_p, new_p], 600)
      );
      this.hermiteSpline.plotCallBack[id].speed +=
        this.hermiteSpline.plotCallBack[id].speedNum;
    }
  }
  remove(entity) {
    this.viewer.entities.remove(entity);
  }
}

// 渐变色
class GradientShadermaterial {
  constructor() {
    this.definitionChanged = new Cesium.Event();
    this.myArg1Copy = undefined;
    Cesium.Material._materialCache.addMaterial("GradientShadermaterial", {
      fabric: {
        type: "GradientShadermaterial",
        uniforms: {
          // color: new Cesium.Cartesian4(_params.red, _params.green, _params.blue, _params.alpha),
          color: new Cesium.Cartesian4(
            0.0784313725490196,
            0.6431372549019608,
            1,
            0.6
          ),
        },
        source: `
                    uniform vec4 color;
                    czm_material czm_getMaterial(czm_materialInput materialInput)
                    {
                        czm_material material = czm_getDefaultMaterial(materialInput);
                        vec2 st = materialInput.st;
                            float d ;
                            vec4 Vcolor =color ;

                            d = distance(st, vec2(0.5, 0.5));
                            if(d > 0.1) {
                              Vcolor.w*=(1.0-smoothstep(0.1,0.5,d));
                            }
                        material.emission = Vcolor.rgb;
                        material.alpha = Vcolor.w;
                        return material;
                    }
                `,
      },
    });
  }
  eventhandle(arg1) {
    this.myArg1Copy = arg1;
  }
  getType() {
    return "GradientShadermaterial";
  }
  getValue(time, result) {
    return result;
  }
}

// 圆圈
export class Circle {
  constructor(layerName, pEntity) {
    this.layerName = layerName || "SmoothCircle";
    this.geoCircle = new c3dApi.GeoCircle(this.layerName);
    this.pEntity = pEntity;
    this.pVisible = false;
    this.id = undefined;
  }
  /**
   * 加载圆圈
   * @param
   */
  load(id, entity, flag, option) {
    // let entity = getEntityById(id + '_beam')
    this.id = id;
    if (entity) {
      const length = entity.cylinder.length.getValue();
      // let color = entity.cylinder.material._color._value
      let color = Cesium.Color.fromCssColorString("rgba(20,164,255)");
      const show = flag !== undefined ? flag : entity.show;
      const p = entity.position;
      // const bottomRadius = 1000 * 1000; //2492 * 1000
      const bottomRadius =
        option.height * Math.tan((option.angle / 180) * Math.PI) * 0.8;
        console.log('产生闭包');
      const circleEntity = this.geoCircle.addToMap({
        id: id + "_circle",
        position: new Cesium.CallbackProperty((a, b) => {
          const newBeam = calculateBeam(
            p.getValue(QTC3DEngine.engine._clock.currentTime),
            Cesium.Math.toRadians(0),
            Cesium.Math.toRadians(0),
            length
          );
          return newBeam[0];
        }, false),
        height: 1000,
        semiMinorAxis: bottomRadius,
        semiMajorAxis: bottomRadius,
        color: color || "rgba(255,0,0,0.2)",
        outline: true,
        fill: true,
        show: show,
        material: color.withAlpha(0.25),
        outlineColor: color.withAlpha(1) || "rgba(255,0,0,1)",
        outlineWidth: 2,
      });
      return circleEntity;
    }
  }
  update() {}
  /**
   * 根据id删除
   * @param {*} id
   */
  removeById(id) {
    this.geoCircle.remove(id + "_circle");
  }
  /**
   * 根据id和状态控制显隐
   * @param {*} id
   * @param {*} status
   */
  visible(id, status) {
    this.geoCircle.dataSource.entities.values.find(
      (p) => p.id == id + "_circle"
    ).show = status;
  }

  hideSelf() {
    if (this.beam.show != false) {
      this.beam.show = false;
    }
  }

  showSelf() {
    if (!this.pVisible) return;
    let v = true;
    if (this.pEntity) {
      if (this.pEntity.show === false) {
        v = false;
      }
    }
    const id = this.id;
    this.geoCircle.dataSource.entities.values.find(
      (p) => p.id == id + "_circle"
    ).show = v;
  }

  hideSelf() {
    const id = this.id;
    this.geoCircle.dataSource.entities.values.find(
      (p) => p.id == id + "_circle"
    ).show = false;
  }

  hide() {
    this.pVisible = false;
    this.hideSelf();
  }
  show() {
    this.pVisible = true;
    this.showSelf();
  }
  /**
   * 删除所有
   */
  remove() {
    this.geoCircle.removeAll(this.layerName);
  }
}

// 波束
class Beam2 {
  constructor(viewer, option) {
    this.viewer = viewer;
    this.beam = undefined;
    this.option = option;
    this.pEntity = option.pEntity;
    this.pVisible = false;
    this.add(option);
  }
  add(option) {
    const radius = option.height * Math.tan((option.angle / 180) * Math.PI);
    // let polygon = []
    // const circle = turf.circle([option.coor[0], option.coor[1]], radius, { steps: 50, units: "meters" })
    // const list = circle.geometry.coordinates.flat(Infinity)
    // polygon = Cesium.Cartesian3.fromDegreesArray(list)
    console.log('产生闭包');
    this.beam = this.viewer.entities.add({
      show: false,
      position: new Cesium.CallbackProperty((e) => {
        //实时处理，类似requestAnimationFrame
        const car3 = option.pointEntity.getValue(Cesium.JulianDate.now()); //获取卫星实时位置
        let cartographic = Cesium.Cartographic.fromCartesian(car3); //笛卡尔坐标转换经纬度
        let point = [
          Cesium.Math.toDegrees(cartographic.longitude),
          Cesium.Math.toDegrees(cartographic.latitude),
          cartographic.height,
        ];
        const bottomCenter = new Cesium.Cartesian3.fromDegrees(
          point[0],
          point[1],
          0
        );
        var midpoint = Cesium.Cartesian3.midpoint(
          bottomCenter,
          car3,
          new Cesium.Cartesian3()
        ); //根据两点计算中间点
        // const circle = turf.circle([point[0], point[1]], radius, { steps: 10, units: "meters" })
        // const list = circle.geometry.coordinates.flat(Infinity)
        // polygon = Cesium.Cartesian3.fromDegreesArray(list)
        // // this.beam.polygon.hierarchy = polygon
        // if (option.mbList) {
        //     for (let index = 0; index < option.mbList.length; index++) {
        //         const element = option.mbList[index];
        //         //计算波束是否探测到了目标
        //         const point = turf.point(element.controlPoints)
        //         const bool = turf.booleanPointInPolygon(point, circle)
        //         if (bool) {
        //             element.spreadUpdate({ //打开衬色
        //                 "svg-lining-visible": true,
        //             })
        //         } else {
        //             const style = element.toJson().properties
        //             if (style.styles[0].children[0].options['svg-lining-visible']) {
        //                 element.spreadUpdate({ //关闭衬色
        //                     "svg-lining-visible": false,
        //                 })
        //             }
        //         }
        //     }
        // }

        return midpoint;
      }, false),
      cylinder: {
        show: false,
        length: option.height,
        topRadius: 0.0,
        bottomRadius: radius,
        topSurface: false, //新增参数，控制顶部是否渲染
        bottomSurface: true, //新增参数，控制底部是否渲染
        outline: false,
        // material: this.getMaterial(option.color, option.height)
        // material: Cesium.Color.fromCssColorString(option.color).withAlpha(0.05) //材质，可编写shader来更改材质
        material: new GradientShadermaterial({
          color: Cesium.Color.fromCssColorString("red"),
        }),
      },
      // polygon: {
      //     // hierarchy: new Cesium.CallbackProperty(e => {
      //     //     const car3 = option.pointEntity.getValue(Cesium.JulianDate.now())
      //     //     let cartographic = Cesium.Cartographic.fromCartesian(car3)
      //     //     let point = [
      //     //         Cesium.Math.toDegrees(cartographic.longitude),
      //     //         Cesium.Math.toDegrees(cartographic.latitude)
      //     //     ]
      //     //     const circle = turf.circle(point, radius, { steps: 50, units: "meters" })
      //     //     const list = circle.geometry.coordinates.flat()
      //     //     const ca3s = list.map(item => {
      //     //         return Cesium.Cartesian3.fromDegrees(...item)
      //     //     })
      //     //     return ca3s
      //     // }, false),
      //     hierarchy: polygon,
      //     height: 1,
      //     material: Cesium.Color.fromCssColorString(option.color).withAlpha(0.05),
      //     outline: true,
      //     outlineColor: Cesium.Color.fromCssColorString(option.color),
      //     outlineWidth: 1,
      // },
    });
  }
  getMaterial(color, height) {
    const vertexShaderSource = `
        attribute vec4 position;
        attribute vec3 normal;
        uniform mat4 modelViewProjectionMatrix;
        uniform mat3 normalMatrix;
        varying float v_height;

        void main(){
            v_height = position.y;
            gl_Position = modelViewProjectionMatrix * position;
        }
        `;
    const fragmentShaderSource = `
        precision mediump float;
        
        uniform vec4 u_color0;
        uniform vec4 u_color1;
        varying float v_height;
        uniform float u_cylinderHeight;

        void main(){
            float heightRatio = (v_height + u_cylinderHeight / 2.0) / u_cylinderHeight;
            heightRatio = clamp(heightRatio,0.0,1.0);
            vec4 color = mix(u_color0,u_color1,heightRatio);

            gl_fragColor = color;
        }
        `;
    const material = new Cesium.Material({
      fabric: {
        type: "Custom",
        uniforms: {
          u_color0: new Cesium.Color.fromCssColorString(color).withAlpha(0.5),
          u_color1: new Cesium.Color.fromCssColorString(color).withAlpha(0.1),
          u_cylinderHeight: height,
        },
        shaders: {
          vertexShader: `
                    attribute vec4 position;
        attribute vec3 normal;
        uniform mat4 modelViewProjectionMatrix;
        uniform mat3 normalMatrix;

        varying float v_height;

        void main(){
            v_height = position.y;
            gl_Position = modelViewProjectionMatrix * position;
        }
                    `,
          fragmentShader: `
                    precision mediump float;
                    
                    uniform vec4 u_color0;
                    uniform vec4 u_color1;
                    varying float v_height;
                    uniform float u_cylinderHeight;
            
                    void main(){
                        float heightRatio = (v_height + u_cylinderHeight / 2.0) / u_cylinderHeight;
                        heightRatio = clamp(heightRatio,0.0,1.0);
                        vec4 color = mix(u_color0,u_color1,heightRatio);
            
                        gl_fragColor = color;
                    }
                    `,
        },
        // vertexShaderSource: vertexShaderSource,
        // fragmentShaderSource: fragmentShaderSource,
        transparent: true,
      },
    });
    return material;
  }

  hideSelf() {
    if (this.beam.show != false) {
      this.beam.show = false;
      this.beam.cylinder.show = false;
    }
  }

  showSelf() {
    if (!this.pVisible) return;
    let v = true;
    if (this.pEntity) {
      if (this.pEntity.show === false) {
        v = false;
      }
    }
    if (this.beam.show != v) {
      this.beam.show = v;
      this.beam.cylinder.show = v;
    }
  }

  hide() {
    this.pVisible = false;
    this.hideSelf();
  }
  show() {
    this.pVisible = true;
    this.showSelf();
  }
}
// 轨道
class Satellite2 {
  constructor(viewer, coor, color, parentEntity) {
    this.viewer = viewer;
    this.polyline = undefined;
    this.pEntity = parentEntity;
    this.pVisible = false;
    this.add(coor, color);
  }
  add(coor, color) {
    const positions = QTC3DEngine.EngineAPI.Cartesian3.fromDegreesArrayHeights(
      coor.flat()
    ); //卫星轨道
    this.polyline = this.viewer.entities.add({
      show: false,
      // new QTC3DEngine.EngineAPI.CallbackProperty(() => {
      //   if (this.pEntity) {
      //     if (this.pEntity.show === false) {
      //       return false;
      //     }
      //   }
      //   return this.visible;
      // }, false),
      polyline: {
        positions: positions,
        width: 0.2,
        material:
          QTC3DEngine.EngineAPI.Color.fromCssColorString(color).withAlpha(0.5),
        // clampToGround: option.ground,
      },
    });
  }

  toggleLine(v) {
    this.pVisible = v;
  }

  hideSelf() {
    if (this.polyline.show != false) {
      this.polyline.show = false;
    }
  }

  showSelf() {
    if (!this.pVisible) return;
    let v = true;
    if (this.pEntity) {
      if (this.pEntity.show === false) {
        v = false;
      }
    }
    if (this.polyline.show != v) {
      this.polyline.show = v;
    }
  }

  hide() {
    this.pVisible = false;
    this.hideSelf();
  }

  show() {
    this.pVisible = true;
    this.showSelf();
  }
}
// 弃用
class Satellite {
  constructor(engine, viewer, style) {
    this.viewer = viewer;
    this.engine = engine;
    this.satellite = undefined;
    this.polylineStyle = style;
    // this.add()
  }
  add() {
    this.satellite = new QTMap.QTMapObject(this.engine, this.polylineStyle);
    this.satellite.addToMap();
  }
  update(controlPoints, option) {
    this.satellite.spreadUpdate({
      controlPoints,
      ...option,
    });
  }
  remove() {
    this.satellite.remove();
  }
}
class Beam {
  constructor(engine, viewer, style) {
    this.viewer = viewer;
    this.engine = engine;
    this.beam = undefined;
    this.beamStyle = style;
    this.add();
  }
  add() {
    this.beam = new QTMap.QTMapObject(this.engine, this.beamStyle);
    this.beam.addToMap();
  }
  update(beamStyle) {
    this.beam.spreadUpdate(beamStyle);
  }
  remove() {
    this.beam.remove();
  }
}
/**
 * 平滑插值
 * @param {*} list - 源数据
 * @param {*} count - 插值分段数
 * @returns
 */
class HermiteSpline {
  constructor() {
    this.plotCallBack = {};
  }
  getSmooth(list, count) {
    let controlPoints = [],
      times = [];
    controlPoints = list.map((item, index) => {
      return Cesium.Cartesian3.fromDegrees(...item);
    });
    for (let k = 0; k < list.length; k++) {
      times.push(k * (1 / (list.length - 1)));
    }
    // console.log('[times]: >>>', times);
    // CatmullRomSpline ,LinearSpline
    let spline = new Cesium.CatmullRomSpline({
      times: times,
      points: controlPoints,
    });
    let positions = [];
    for (let i = 0; i < list.length * count; i++) {
      let cartesian3 = spline.evaluate(i / count / list.length);
      positions.push(cartesian3);
    }
    return positions;
  }
  setPostion(entity, id) {
    entity.position = new Cesium.CallbackProperty((time, b) => {
      let baseRotation = this.plotCallBack[id].baseRotation
        ? this.plotCallBack[id].baseRotation
        : 0;
      const hpr = new Cesium.HeadingPitchRoll(
        Cesium.Math.toRadians(180 + baseRotation),
        0,
        0
      );
      // 动画处理逻辑，根据业务需要进行拓展
      let currentTime = Cesium.JulianDate.now();
      let elapsedTime = Cesium.JulianDate.secondsDifference(
        currentTime,
        this.plotCallBack[id].startTime
      );
      let pointA = undefined;
      let pointB = undefined;
      let result = undefined;

      if (
        elapsedTime >= this.plotCallBack[id].speed ||
        !this.plotCallBack[id].cartesin3.length
      ) {
        if (!this.plotCallBack[id].cartesin3.length) {
          result = this.plotCallBack[id].position;
        } else {
          if (this.plotCallBack[id].updateEndCallBack)
            this.plotCallBack[id].updateEndCallBack(entity);

          result =
            this.plotCallBack[id].cartesin3[
              parseInt(this.plotCallBack[id].cartesin3.length - 1)
            ];
          pointA =
            this.plotCallBack[id].cartesin3[
              parseInt(this.plotCallBack[id].cartesin3.length - 2)
            ];
          pointB =
            this.plotCallBack[id].cartesin3[
              parseInt(this.plotCallBack[id].cartesin3.length - 1)
            ];
          this.plotCallBack[id].position = result;
        }
        this.plotCallBack[id].startTime = new Cesium.JulianDate.now();
        this.plotCallBack[id].speed = 1;
        this.plotCallBack[id].cartesin3 = [];
      } else {
        let sliceIndex = parseInt(
          Math.ceil(
            (elapsedTime.toFixed(2) / this.plotCallBack[id].speed) *
              this.plotCallBack[id].cartesin3.length
          ) - 1
        );
        if (sliceIndex > this.plotCallBack[id].cartesin3.length)
          sliceIndex = parseInt(this.plotCallBack[id].cartesin3.length - 1);
        result = this.plotCallBack[id].cartesin3[sliceIndex];
        let sliceIndexA = parseInt(
          Math.ceil(
            (elapsedTime.toFixed(2) / this.plotCallBack[id].speed) *
              this.plotCallBack[id].cartesin3.length
          ) - 2
        );
        if (sliceIndexA > this.plotCallBack[id].cartesin3.length)
          sliceIndexA = parseInt(this.plotCallBack[id].cartesin3.length - 2);
        pointA = this.plotCallBack[id].cartesin3[sliceIndexA];
        let sliceIndexB = parseInt(
          Math.ceil(
            (elapsedTime.toFixed(2) / this.plotCallBack[id].speed) *
              this.plotCallBack[id].cartesin3.length
          ) - 1
        );
        if (sliceIndexB > this.plotCallBack[id].cartesin3.length)
          sliceIndexB = parseInt(this.plotCallBack[id].cartesin3.length - 1);
        pointB = this.plotCallBack[id].cartesin3[sliceIndexB];
      }
      if (pointA && pointB && this.plotCallBack[id].cartesin3.length) {
        //建立以点A为原点，X轴为east，Y轴为north，Z轴朝上的坐标
        const transform = Cesium.Transforms.eastNorthUpToFixedFrame(pointA);
        //向量A,B
        const positionvector = Cesium.Cartesian3.subtract(
          pointB,
          pointA,
          new Cesium.Cartesian3()
        );
        const vector = Cesium.Matrix4.multiplyByPointAsVector(
          Cesium.Matrix4.inverse(transform, new Cesium.Matrix4()),
          positionvector,
          new Cesium.Cartesian3()
        );
        if (vector.x == 0.0 && vector.y == 0.0 && vector.z == 0.0)
          return result;
        const pitchVector = Cesium.Matrix4.multiplyByPointAsVector(
          Cesium.Matrix4.inverse(transform, transform),
          positionvector,
          positionvector
        );
        //归一化
        const direction = Cesium.Cartesian3.normalize(
          vector,
          new Cesium.Cartesian3()
        );
        // console.log(direction,'direction');
        const pitchDirection = Cesium.Cartesian3.normalize(
          pitchVector,
          pitchVector
        );
        //heading、pitch
        const yaw =
          Math.atan2(direction.y, direction.x) - Cesium.Math.PI_OVER_TWO;
        const heading = Cesium.Math.TWO_PI - Cesium.Math.zeroToTwoPi(yaw);
        const pitch =
          Cesium.Math.PI_OVER_TWO - Cesium.Math.acosClamped(pitchVector.z);
        entity.orientation = Cesium.Transforms.headingPitchRollQuaternion(
          pointA,
          {
            heading: heading + hpr.heading,
            pitch: pitch,
            roll: 0,
          }
        );
      }
      if (this.plotCallBack[id].callBack) {
        this.plotCallBack[id].callBack(result);
      }
      return result;
    }, false);
  }
  getCarToCoor(car) {
    let cartographic = Cesium.Cartographic.fromCartesian(car);
    let point = [
      Cesium.Math.toDegrees(cartographic.longitude),
      Cesium.Math.toDegrees(cartographic.latitude),
      cartographic.height,
    ];
    return point;
  }
}
class customMaterial {
  constructor() {
    Cesium.Material._materialCache.addMaterial("CustomMatrial", {
      fabric: {
        type: "CustomMatrial",
        uniforms: {
          // uColor: Cesium.Color.YELLOW
          uTime: 2,
          // uImage: '/images/popup3.png'
          // image: '/images/default_markers.png',
          // animationSpeed: 0.02,
          // color: Cesium.Color.GREEN.withAlpha(1.0),
          // repeat: new Cesium.Cartesian2(1.0, 1.0)
        },
        source: `
                  czm_material czm_getMaterial(czm_materialInput materialInput) {
                    czm_material material = czm_getDefaultMaterial(materialInput);\n\
                    vec2 st = materialInput.st;
                     vec3 vColor = vec3(0.0,0.0,1.0);
                     float opacity = distance(st, vec2(0.5,0.5));
                     float alpha = (0.5-opacity) *.7;
                     material.alpha = alpha;\n\
                    // material.diffuse = vColor;\n\
                    material.emission = vColor;\n\
                   
                    return material;
                  }
              `,
      },
    });
  }
  getType() {
    return "CustomMatrial";
  }
  getValue(time, result) {}
}

function getEntityById(id) {
  let entity;
  QTC3DEngine.engine.dataSources._dataSources.forEach((item) => {
    item.entities.values.forEach((element) => {
      if (element.id === id) {
        entity = element;
      }
    });
  });
  return entity;
}

/**
 * 计算波束位置
 * @param {*} position
 * @param {*} az
 * @param {*} el
 * @param {*} range
 * @returns
 */
function calculateBeam(position, az, el, range) {
  let posi = [];
  if (!position) return posi;
  let heading = az - Cesium.Math.toRadians(0);
  let pitch = Cesium.Math.toRadians(0) + el;
  let hpr = new Cesium.HeadingPitchRoll(heading, pitch, 0.0);
  let x = (range / 2.0) * Math.sin(pitch) * Math.cos(heading);
  let y = (-range / 2.0) * Math.sin(heading) * Math.sin(pitch);
  let z = (-range / 2.0) * Math.cos(pitch);
  let offset = new Cesium.Cartesian3(x, y, z);
  let enuTransform = Cesium.Transforms.eastNorthUpToFixedFrame(position);
  Cesium.Matrix4.multiplyByPointAsVector(enuTransform, offset, offset);
  let newPosition = Cesium.Cartesian3.add(
    position,
    offset,
    new Cesium.Cartesian3()
  );
  let orientation = Cesium.Transforms.headingPitchRollQuaternion(position, hpr);
  posi = [newPosition, orientation];
  return posi;
}

export { Satellite, Beam, SpaceClass };
