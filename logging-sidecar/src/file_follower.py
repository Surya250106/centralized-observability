import time
import os

def follow(filepath, poll_interval=1):
    """
    Reliable file tail implementation for Docker volumes.
    """
    with open(filepath, "r") as file:
        file.seek(0, os.SEEK_SET)  # start from beginning

        while True:
            where = file.tell()
            line = file.readline()

            if not line:
                file.seek(where)
                time.sleep(poll_interval)
            else:
                yield line.strip()