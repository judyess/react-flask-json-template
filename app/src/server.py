from os import device_encoding
from flask import Flask, jsonify, request
from flask_cors import CORS
import json

app = Flask(__name__)
cors = CORS(app, origins="*")


# This works. But I had to mess with the paths to the server. In Package.json, the proxy address for the server data needs to be typed out (so don't use http://localhost, use http://127.0.etc)
#this retrieves the json data from a separate file and uploads it to the URL specified
@app.route("/mydata", methods=['GET'])
def getCustomfromFile():
    with open('db.json', 'r') as json_file: # read the file db.json, then use json.load to upload it to the server
        data = json.load(json_file)
    return(jsonify(data))

@app.route("/", methods=['GET'])
def getJSONfromFile():
    with open('db.json', 'r') as json_file: # read the file db.json, then use json.load to upload it to the server
        data = json.load(json_file)
    return(jsonify(data))

@app.route("/mydata/<int:id>", methods=['GET'])
def getSpecificData(id):
    thisData = getJSONfromFile()
    if thisData.is_json:
        data = thisData.json
    else:
        data = "no JSON data"
    return((data["custom"][id])) 

@app.route("/rotationMatrices", methods=['GET'])
def getRotationMatrix():
    thisData = getJSONfromFile()
    if thisData.is_json:
        data = thisData.json
    else:
        data = "no JSON data"
    return((data["rotationMatrices"]))

# start this file containing the server data using >> python server.py
if __name__=="__main__":
    app.run(debug=True, port=5000)