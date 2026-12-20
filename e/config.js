// Configuração das páginas de embaixador do Sarau.
// A chave abaixo é a chave pública (anon) do Supabase, a mesma que vai dentro do app.
window.SARAU = {
  supabaseUrl: 'https://xpwmfjmynstnmfshcncu.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhwd21mam15bnN0bm1mc2hjbmN1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ3NjY2NDAsImV4cCI6MjExMDM0MjY0MH0.8DVYsgYMgPi3Kb3eYZRTfyf5yXXS1sQA_561MbXQPiU',
  site: 'https://sarauapp.com.br',
  // Data do lançamento nas lojas (só para os textos).
  lancamento: '2026-12-20T00:00:00-03:00',
  // DIA 20/12: troque para true quando o app estiver aprovado no Google Play.
  // Isso liga os botões de download do site inteiro (página inicial e páginas de embaixador).
  downloadLiberado: true,
  // Google Play: o código do embaixador vai junto no link (aparece nos relatórios do Play Console).
  androidPackage: 'app.sarau.leitura',
  // App Store: preencha com o "Apple ID" do app (App Store Connect › App Information) e,
  // para medir downloads por embaixador, o "provider token" (pt) de App Analytics › Campaigns.
  appleAppId: '6836049411',
  appleProviderToken: '',
  // Troque para true quando a versão do app com o campo "Algum embaixador te indicou?" estiver nas lojas.
  campoIndicacao: false
};
