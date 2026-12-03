process.env.ADMIN_API_KEY = 'test-key';
require('./data-fixture')();
const request=require('supertest'); const app=require('../index');

describe('Auditoría', ()=>{
  test('las acciones administrativas quedan registradas y son de solo lectura', async ()=>{
    const bridge = await request(app).post('/api/admin/bridges').set('x-api-key','test-key').send({name:'bridge-madrid'});
    const r=await request(app).get('/api/admin/audit').set('x-api-key','test-key');
    expect(r.statusCode).toBe(200);
    expect(bridge.status).toBe(201);
    expect(r.body.data).toContainEqual(expect.objectContaining({
      action: 'bridges.manage', target: bridge.body.data.id, meta: { op: 'create' }
    }));
  });
  test('no existe endpoint para borrar o modificar auditoría', async ()=>{
    const r=await request(app).delete('/api/admin/audit/algo').set('x-api-key','test-key');
    expect(r.statusCode).toBe(404);
  });
});
