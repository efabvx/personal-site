import { Box, Link, Typography } from '@mui/material';
import { DefinitionDescription } from '@/components/common/Policy/DefinitionDescription';
import { DescriptionList } from '@/components/common/Policy/DescriptionList';
import { DescriptionTerm } from '@/components/common/Policy/DescriptionTerm';

const questions = [
  {
    question: '1. 記事が表示されない',
    answer:
      '一覧を下に引いて読み込み直してください。回数の上限に達したら Qiita と連携してください。1 時間に 1,000 回まで読み込めるようになります。',
  },
  {
    question: '2. 通知が届かない',
    answer:
      'アプリの設定の「通知」と iPhone の設定の「通知を許可」の両方を入れてください。2 日開かないと通知は止まります。',
  },
  {
    question: '3. 記事やコメントを報告したい',
    answer:
      '記事やコメントの「…」から Qiita の運営に報告できます。書いた人をミュートすると、その人の記事とコメントが出なくなります。',
  },
  {
    question: '4. データを消したい',
    answer: 'アプリの設定の「データの消去」で種類ごとに消せます。',
  },
];

export const QiitaReader: React.FC = () => {
  return (
    <Box m={2}>
      <Typography variant="h5" fontWeight={'bold'} mb={0.5}>
        QiitaReader
      </Typography>
      <Typography variant="h6" fontWeight={'bold'} mb={2}>
        サポート
      </Typography>
      <DescriptionList>
        {questions.map(({ question, answer }) => (
          <Box key={question} component={'span'} display="block">
            <DescriptionTerm term={question} />
            <DefinitionDescription>{answer}</DefinitionDescription>
          </Box>
        ))}
        <DescriptionTerm term="5. お問い合わせ" />
        <DefinitionDescription>
          不具合やご要望は下記のメールアドレスまでご連絡ください。
          <br />
          <Link href="mailto:efabvx@gmail.com">efabvx@gmail.com</Link>
        </DefinitionDescription>
      </DescriptionList>
      <Link href="/qiita-reader/policy/">プライバシーポリシー</Link>
    </Box>
  );
};
