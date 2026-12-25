import { Link, Stack, Typography } from '@mui/material';
import { PolicyLayout } from '@/components/common/Layout/PolicyLayout';
import { ContactDescription } from '@/components/common/Policy/ContactDescription/ContactDescription';
import { DefinitionDescription } from '@/components/common/Policy/DefinitionDescription';
import { DescriptionList } from '@/components/common/Policy/DescriptionList';
import { DescriptionTerm } from '@/components/common/Policy/DescriptionTerm';

type ParagraphsProps = {
  lines: React.ReactNode[];
};

const Paragraphs: React.FC<ParagraphsProps> = ({ lines }: ParagraphsProps) => {
  return (
    <DefinitionDescription>
      <Stack component={'span'} direction="column" spacing={1}>
        {lines.map((line, index) => (
          <Typography key={index} component={'span'}>
            {line}
          </Typography>
        ))}
      </Stack>
    </DefinitionDescription>
  );
};

export const Policy: React.FC = () => {
  return (
    <PolicyLayout title="QiitaReader">
      <DescriptionList>
        <DescriptionTerm term="1. 取得する情報" />
        <Paragraphs
          lines={[
            '最初の案内か設定の画面で「利用状況を送る」を選んだ場合だけ次の情報を取得します。',
            '・使われた機能の種類と回数',
            '・端末の機種',
            '・iOS とアプリのバージョン',
            '・言語の設定',
            '・IP アドレスから推定したおおよその地域',
            '・アプリごとに作られる識別子（アプリインスタンス ID とベンダー識別子）',
            '読んだ記事・検索した言葉・Qiita のアカウントの情報は取得しません。',
            '広告のための識別子は使いません。',
          ]}
        />

        <DescriptionTerm term="2. 取得する方法と目的" />
        <Paragraphs
          lines={[
            'アプリに組み込んだ Google アナリティクス for Firebase で取得します。',
            '使われ方を数えてアプリの改善に使います。ほかの目的には使いません。',
          ]}
        />

        <DescriptionTerm term="3. 情報の送信先" />
        <Paragraphs
          lines={[
            '1 の情報は Google LLC に送信します。情報は同社のサーバーに保存されます。',
            'Google LLC はこのポリシーと同等以上の水準で情報を保護します。',
            <>
              詳しくは{' '}
              <Link
                href="https://policies.google.com/privacy?hl=ja"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google のプライバシーポリシー
              </Link>{' '}
              をご覧ください。
            </>,
            'Google LLC のほかの第三者には提供しません。',
          ]}
        />

        <DescriptionTerm term="4. 保存する期間と送信の停止" />
        <Paragraphs
          lines={[
            '利用者ごとの記録の保存期間は最後の利用から最長で 14 か月です。',
            '期間が過ぎると自動的に削除されます。個人を特定できない集計の数は残ります。',
            '設定の画面の「利用状況を送る」を切ると、それ以降は送信しません。端末に残っている記録とアプリインスタンス ID も消します。',
            '送信済みの記録はどなたの物かを特定できないため、個別には削除できません。上の期間が過ぎると消えます。',
          ]}
        />

        <DescriptionTerm term="5. 端末の中だけに保存する情報" />
        <Paragraphs
          lines={[
            '次の情報は端末の中だけに保存します。開発者には送信しません。',
            '・あとで読む記事とオフラインの記事',
            '・閲覧と検索の履歴',
            '・読んだ記録と実績',
            '・記事のまとめの控え',
            '・ミュートした人',
            '・テーマやアイコンなどのアプリの設定',
            '設定の画面の「データの消去」で消せます。アプリを削除しても消えます。',
            '「3 行でまとめる」は Apple が提供する端末の中の AI で処理します。記事の内容を外部の AI には送りません。',
          ]}
        />

        <DescriptionTerm term="6. 通信する相手と Qiita との連携" />
        <Paragraphs
          lines={[
            '記事と画像は Qiita と画像の配信元から直接読み込みます。その通信には IP アドレスなどが含まれます。',
            'トレンドの「おすすめ」の一覧は開発者のサイトから読み込みます。このサイトは GitHub のサーバーに置いています。読んだ記事などの情報は送りません。',
            '「見た目を変える」で作ったコードは利用者が Qiita の自己紹介に保存します。自己紹介は Qiita で公開されます。',
            '連携は任意です。連携しなくても記事を読めます。',
            '受け付けているかは連携を始めるときに開発者のサイトから読み込みます。',
            '連携すると Qiita が発行するアクセストークンを端末のキーチェーンに保存します。アカウントの公開プロフィールも端末に保存します。',
            'トークンは Qiita の API との通信だけに使います。開発者には送信しません。',
            '設定の画面の「連携を解除」を押すと、端末のトークンとプロフィールを消します。Qiita 側の許可も取り消します。',
            'アプリを削除しただけではトークンが端末に残ることがあります。削除の前に連携を解除してください。',
          ]}
        />

        <DescriptionTerm term="7. お問い合わせでいただく情報" />
        <Paragraphs
          lines={['いただいた連絡先と内容は返信と不具合の調査だけに使います。']}
        />

        <DescriptionTerm term="8. 免責事項" />
        <Paragraphs
          lines={[
            '不具合には可能な範囲で対応します。本アプリの利用で生じた損害について開発者は責任を負わないものとします。',
            '本アプリは個人が開発しています。Qiita 株式会社が提供するものではありません。',
          ]}
        />

        <DescriptionTerm term="9. 改定" />
        <Paragraphs
          lines={[
            '内容を変えるときはこのページでお知らせします。',
            '改定日: 2026 年 12 月 25 日',
          ]}
        />

        <ContactDescription order={10} />
      </DescriptionList>
    </PolicyLayout>
  );
};
