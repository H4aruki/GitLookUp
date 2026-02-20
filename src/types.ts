// Githubから返ってくるデータの形を定義。
//TypeScriptの最大の特徴である「型」を定義。

export interface GitHubUser{
    login: string;
    name: string | null;
    public_repos: number;
    avatar_url: string;
    bio: string | null;
}