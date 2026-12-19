---
tags: [painel]
---

# 🧭 Painel

## Projetos ativos
```dataview
TABLE prazo AS "Prazo", area-relacionada AS "Área"
FROM "01-Projetos"
WHERE status = "ativo"
SORT prazo ASC
```

## Notas criadas nos últimos 7 dias
```dataview
LIST
FROM ""
WHERE file.cday >= date(today) - dur(7 days)
SORT file.cday DESC
```

## Notas sem tags (pendentes de organização)
```dataview
LIST
FROM ""
WHERE length(tags) = 0
```

## Notas na Inbox aguardando processamento
```dataview
LIST
FROM "00-Inbox"
```

## Áreas ativas
```dataview
LIST
FROM "02-Areas"
```
