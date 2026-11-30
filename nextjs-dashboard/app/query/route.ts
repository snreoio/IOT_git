// ===== 14. Next.js 3 : Database: Executing queries (슬라이드 21) =====
// 주석 제거하고 안내 문구(Response.json 4줄) 삭제 → localhost:3000/query 에서 amount 가 666 인 Invoice 의 amount, name 확인
import postgres from 'postgres';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

async function listInvoices() {
  const data = await sql`
    SELECT invoices.amount, customers.name
    FROM invoices
    JOIN customers ON invoices.customer_id = customers.id
    WHERE invoices.amount = 666;
  `;

  return data;
}

export async function GET() {
  try {
    return Response.json(await listInvoices());
  } catch (error) {
    return Response.json({ error }, { status: 500 });
  }
}
