from flask import Flask, Response

app = Flask(__name__)

latest_metrics = ""


def update_metrics(metrics_text):
    global latest_metrics
    latest_metrics = metrics_text


@app.route("/metrics")
def metrics():
    return Response(latest_metrics, mimetype="text/plain")