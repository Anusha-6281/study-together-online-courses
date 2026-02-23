function addTopic(){
    let topic=document.getElementById("topic").value;

    let li=document.createElement("li");
    li.textContent=topic;

    document.getElementById("topicList")
    .appendChild(li);
}

function addCourse(){
    let course=document.getElementById("course").value;

    let li=document.createElement("li");
    li.textContent=course;

    document.getElementById("courseList")
    .appendChild(li);
}