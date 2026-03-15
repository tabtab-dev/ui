#!/usr/bin/env node
import { selectApp } from '../dist/index.mjs'

selectApp().catch(console.error)
