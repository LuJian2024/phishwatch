import express from 'express';
import { generateReports } from './data.js'

const app = express();
const REPORTS = generateReports(300);

const SORTABLE = ['id', 'url', 'targetBrand', 'status', 'reportedAt'];
const STATUSES = ['new', 'in_review', 'confirmed', 'false_positive', 'taken_down'];

// Nur zum Testen: künstliche Verzögerung über Umgebungsvariable
app.use('/api', (_req,_res,next)=>setTimeout(next,Number(process.env.DELAY_MS ?? 0)))

// 列表:分页 + 排序 + 搜索 + 筛选
app.get('/api/reports', (req, res) => {
    // 查询参数都来自用户,一律校验后再用
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const pageSize = Math.min(100, Math.max(1, parseInt(req.query.pageSize) || 20));
    const sort = SORTABLE.includes(req.query.sort) ? req.query.sort : 'reportedAt';
    const dir = req.query.order === 'asc' ? 1 : -1;
    const q = String(req.query.q ?? '').trim().toLowerCase();
    const status = STATUSES.includes(req.query.status) ? req.query.status : null;
    const brand = req.query.brand ? String(req.query.brand) : null;

    let list = REPORTS.filter(
        (r) =>
            (!q || r.url.toLowerCase().includes(q) || r.targetBrand.toLowerCase().includes(q)) &&
            (!status || r.status === status) &&
            (!brand || r.targetBrand === brand),
    );

    list.sort((a, b) => (a[sort] > b[sort] ? dir : a[sort] < b[sort] ? -dir : 0));

    const total = list.length;
    const items = list.slice((page - 1) * pageSize, page * pageSize); 
    res.json({ items, total, page, pageSize });

}
)

// 单条
app.get('/api/reports/:id', (req, res) => {
    const report =REPORTS.find((r) => r.id === Number(req.params.id));
    if(!report) return res.status(404).json({message: 'Meldung nicht gefunden'});
    res.json(report);
})

// 品牌列表(之后做筛选下拉框用)
app.get('/api/brands', (_req,res)=>{
    res.json([...new Set(REPORTS.map((r)=>r.targetBrand))].sort())
})

app.get('/api/stats', (_req, res) => {
  const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  for (const r of REPORTS) byStatus[r.status]++;
  res.json({ total: REPORTS.length, byStatus });
});

app.listen(3000,()=>console.log('API läuft auf http://localhost:3000'))
