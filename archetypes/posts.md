---
title: "{{ replace .Name "-" " " | title }}" 
date: {{ .Date }} {{ $parsedDate := time .Date }} 
months: ["{{ $parsedDate.Format "2006-01" }}"]
categories: []
tags: []
weight: 1
summary: ""
---


