import { useState } from 'react';

function Training() {
    const [train1,settrain1]=useState({name:'',set:'',rep:'',memo:''})
    const [train,settrain]=useState([])
    const [memo,setmemo]=useState(false)
    const [memo1,setmemo1]=useState()
    const [memo2,setmemo2]=useState(false)
    const [memo3,setmemo3]=useState(false)
    const [memo4,setmemo4]=useState(false)
    const [body,setbody]=useState({wei:'',weipar:'',picture:''})
    const [body1,setbody1]=useState([])

    const [todayTrain,settodayTrain]=useState([])
    const [deleteTarget,setdeleteTarget]=useState(null)
    const [deleteConfirm,setdeleteConfirm]=useState(false)

    const bodyc=(e)=>{
        const file = e.target.files[0];

        if (!file) {
            return;
        }

        const reader=new FileReader();

        reader.onload=()=>{
            setbody({...body,picture:reader.result})
        };

        reader.readAsDataURL(file);
    }

    return (
        <div>

            <h2>トレーニング記録</h2>

            <input
                type="text"
                value={train1.name}
                onChange={(e)=> settrain1({ ...train1, name: e.target.value })}
            />

            <input
                type="text"
                value={train1.set}
                onChange={(e)=> settrain1({ ...train1, set: e.target.value })}
            />

            <input
                type="text"
                value={train1.rep}
                onChange={(e)=> settrain1({ ...train1, rep: e.target.value })}
            />

            <button onClick={()=>{
                settrain([...train,train1]);
                settrain1({name:'',set:'',rep:'',memo:''})
            }}>
                保存
            </button>

            {train.map((tr)=>
                <div className='menu'>

                    <p>{tr.name}:{tr.set}:{tr.rep}</p>

                    <img
                        src="\picture\OIP.jpg"
                        alt=""
                        className='memo'
                        onClick={()=>{setmemo(true),setmemo3(false)}}
                    />

                    <img
                        src="\picture\memo-pad_green.png"
                        alt=""
                        className='memo'
                        onClick={()=>{setmemo2(true),setmemo4(false)}}
                    />

                    <img
                        className="batu"
                        src="/picture/OIP.webp"
                        alt="削除"
                        onClick={() => {
                            setdeleteTarget(tr);
                            setdeleteConfirm(true);
                        }}
                    />

                    {memo &&
                        <div className={memo3 ?'memoc':'memo1'}>
                            <p className='memo2'>メモ</p>

                            <input
                                className='memo2'
                                type="text"
                                value={tr.memo}
                                onChange={(e) => settrain(
                                    train.map((tr1) =>
                                        tr.name==tr1.name
                                            ? { ...tr1, memo: e.target.value }
                                            : tr1
                                    )
                                )}
                            />

                            <button onClick={()=>setmemo3(true)}>保存</button>
                        </div>
                    }

                    {memo2 &&
                        <div className={memo4? 'memoc':'memo1'}>
                            <p className='memo2'>
                                {train.map((tr1)=>tr.name==tr1.name && <p>{tr1.memo}</p>)}
                                <button onClick={()=>setmemo4(true)}>閉じる</button>
                            </p>
                        </div>
                    }

                    <input
                        type="checkbox"
                        checked={todayTrain.some(
                            (item) =>
                                item.name === tr.name &&
                                item.set === tr.set &&
                                item.rep === tr.rep
                        )}
                        onChange={(e) => {
                            if (e.target.checked) {
                                settodayTrain([
                                    ...todayTrain,
                                    tr
                                ]);
                            } else {
                                settodayTrain(
                                    todayTrain.filter(
                                        (item) =>
                                            !(
                                                item.name === tr.name &&
                                                item.set === tr.set &&
                                                item.rep === tr.rep
                                            )
                                    )
                                );
                            }
                        }}
                    />

                    {deleteConfirm && deleteTarget === tr && (
                        <div className="warning">
                            <p>本当に削除する？</p>

                            <button
                                onClick={() => {
                                    settrain(train.filter((item) => item !== deleteTarget));
                                    settodayTrain(todayTrain.filter((item) => item !== deleteTarget));
                                    setdeleteConfirm(false);
                                    setdeleteTarget(null);
                                }}
                            >
                                削除
                            </button>

                            <button
                                onClick={() => {
                                    setdeleteConfirm(false);
                                    setdeleteTarget(null);
                                }}
                            >
                                いいえ
                            </button>
                        </div>
                    )}

                </div>
            )}

            <h2>本日のトレーニング</h2>

            {todayTrain.map((tr) =>
                <div>
                    <p>{tr.name}:{tr.set}:{tr.rep}</p>
                        
                </div>
         
            )} 
                <button onClick>保存</button>
        
            <h2>体の変化</h2>

            <input
                type='text'
                value={body.wei}
                onChange={(e)=>setbody({...body,wei:e.target.value})}
            />

            <input
                type="text"
                value={body.weipar}
                onChange={(e)=>setbody({...body,weipar:e.target.value})}
            />

            <input type="file" onChange={bodyc}/>

            <button onClick={()=>{
                setbody1([...body1,body]);
                setbody({wei:'',weipar:'',picture:''})
            }}>
                保存
            </button>

            <div className='body1'>
                {body1.map((e)=>
                    <div className='body2'>
                        <p>{e.wei}:{e.weipar}</p>
                        <img src={e.picture} id='body' alt="" />
                    </div>
                )}
            </div>

        </div>
    );
}

export default Training;
