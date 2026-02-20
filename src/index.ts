// APIのメインロジック

import express, { Request, Response } from 'express';
import axios from 'axios';
import { GitHubUser } from './types';

import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(cors());   //すべてのアクセス元からの通信を許可。

app.get('/user/:username', async(req: Request, res: Response) => {
    const { username } = req.params;

    try{
    // 非同期処理でGithub APIを叩く(awaitを使用)
    const response = await axios.get<GitHubUser>(`https://api.github.com/users/${username}`)

    //成功時のレスポンス
    res.json({
        success: true,
        data: response.data
    });
    } catch(error: any){ 
        //エラーハンドリング
        if(error.response?.status === 404){
            res.status(404).json({success: false, message: "User not found"});
        } else{
            res.status(500).json({success: false, message: "Internal Server Error"});
        }
    }
});

app.listen(PORT, () => {
    console.log(`GitLookUp API is runnnig on http://localhost:${PORT}`);
});