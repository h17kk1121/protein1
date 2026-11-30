import "./App.css";
import { useState, useEffect } from 'react';
import Food from './Food';
import Training from './Training';

function App() {

const [math, setmath] = useState(() => {
    const data = localStorage.getItem("math");
    return data ? JSON.parse(data) : [];
});

const [eat, seteat] = useState(() => {
    const data = localStorage.getItem("eat");
    return data ? JSON.parse(data) : { name: '', count: '' };
});

const [anytime, setanytime] = useState(() => {
    const data = localStorage.getItem("anytime");
    return data ? JSON.parse(data) : [];
});

const [train1,settrain1]=useState(() => {
    const data = localStorage.getItem("train1");
    return data ? JSON.parse(data) : {name:'',set:'',rep:'',memo:''};
});

const [train,settrain]=useState(() => {
    const data = JSON.parse(localStorage.getItem("train"));
    return Array.isArray(data) ? data : [];
});

const [todayTrain,settodayTrain]=useState(() => {
    const data = localStorage.getItem("todayTrain");
    return data ? JSON.parse(data) : [];
});

const [body,setbody]=useState(() => {
    const data = localStorage.getItem("body");
    return data ? JSON.parse(data) : {wei:'',weipar:'',picture:''};
});

const [body1,setbody1]=useState(() => {
    const data = localStorage.getItem("body1");
    return data ? JSON.parse(data) : [];
});


useEffect(() => {
    localStorage.setItem("math", JSON.stringify(math));
}, [math]);

useEffect(() => {
    localStorage.setItem("anytime", JSON.stringify(anytime));
}, [anytime]);

useEffect(() => {
    localStorage.setItem("eat", JSON.stringify(eat));
}, [eat]);

useEffect(() => {
    localStorage.setItem("train1", JSON.stringify(train1));
}, [train1]);

useEffect(() => {
    localStorage.setItem("train", JSON.stringify(train));
}, [train]);

useEffect(() => {
    localStorage.setItem("todayTrain", JSON.stringify(todayTrain));
}, [todayTrain]);

useEffect(() => {
    localStorage.setItem("body", JSON.stringify(body));
}, [body]);

useEffect(() => {
    localStorage.setItem("body1", JSON.stringify(body1));
}, [body1]);


return (
    <div>
        <h1>ムキムキ日記</h1>

        <Food
            math={math}
            setmath={setmath}
            anytime={anytime}
            setanytime={setanytime}
            eat={eat}
            seteat={seteat}
        />

        <Training
            train1={train1}
            settrain1={settrain1}
            train={train}
            settrain={settrain}
            todayTrain={todayTrain}
            settodayTrain={settodayTrain}
            body={body}
            setbody={setbody}
            body1={body1}
            setbody1={setbody1}
        />

    </div>
);
}

export default App;
